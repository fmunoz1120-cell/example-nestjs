import { Controller, Post, Body, HttpCode, HttpStatus, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Public } from './decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  
  @Public() // Marca esta ruta como pública, sin necesidad de autenticación
  @HttpCode(HttpStatus.OK) // Cambia el status de 201 a 200
  @Post('login') // Ruta final: POST /auth/login
  async login(@Body() loginDto: LoginDto) {
    try {
      return await this.authService.login(loginDto);
    } catch (error) {
      // Si el error ya es una excepción de Nest, la lanzamos tal cual
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      // Para cualquier otro error inesperado
      throw new UnauthorizedException('Error al intentar iniciar sesión');
    }
  }

}
