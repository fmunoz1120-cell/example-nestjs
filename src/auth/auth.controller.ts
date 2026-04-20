import { Controller, Post, Body, HttpCode, HttpStatus, UnauthorizedException, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Public } from './decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  
  @Public() // Marca esta ruta como pública, sin necesidad de autenticación
  @HttpCode(HttpStatus.OK) // Cambia el status de 201 a 200
  @Post('login') // Ruta final: POST /auth/login
  async login(@Body() loginDto: LoginDto, @Res() res: Response) {
    try {
      const { access_token, user } = await this.authService.login(loginDto);
      
      // Establecer el token en una cookie httpOnly
      res.cookie('access_token', access_token, {
        httpOnly: true,      // No accesible desde JavaScript (previene XSS)
        secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
        sameSite: 'strict',  // CSRF protection
        maxAge: 1 * 60 * 60 * 1000, // 1 hora
        path: '/',
      });

      return res.json({
        message: 'Login exitoso',
        user,
        access_token, // También retornar el token en la respuesta (opcional)
      });
    } catch (error) {
      // Si el error ya es una excepción de Nest, la lanzamos tal cual
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      // Para cualquier otro error inesperado
      throw new UnauthorizedException('Error al intentar iniciar sesión');
    }
  }

  @HttpCode(HttpStatus.OK)
  @Post('logout') // Ruta final: POST /auth/logout
  async logout(@Res() res: Response) {
    // Limpiar la cookie eliminándola (maxAge: 0)
    res.clearCookie('access_token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
    });

    return res.json({
      message: 'Logout exitoso',
    });
  }

}
