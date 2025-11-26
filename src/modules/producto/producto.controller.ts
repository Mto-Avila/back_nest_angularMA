import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('producto')
@Controller('producto')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  @Post()
  create(@Body() createProductoDto: CreateProductoDto) {
    return this.productoService.create(createProductoDto);
  }

  @Get()
  findAll() {
    return this.productoService.findAll();
  }

  // ✅ Ruta con búsqueda, ordenamiento y paginación
  @Get('back')
  async backend(
    @Query('q') q?: string,
    @Query('sort') sort?: string,            // asc | desc
    @Query('page') page: string = '1',       // número de página
    @Query('limit') limit: string = '10',    // cantidad por página
  ) {
    const builder = await this.productoService.queryBuilder('productos');

    // 👉 Convertir page y limit a número
    const pageNumber = parseInt(page, 10) || 1;
    const limitNumber = parseInt(limit, 10) || 10;
    const skip = (pageNumber - 1) * limitNumber;

    // 🔍 FILTRO POR NOMBRE
    if (q) {
      builder.where("productos.nombre LIKE :q", { q: `${q}%` });
    }

    // ⬆⬇ ORDENAMIENTO
    if (sort && ['asc', 'desc'].includes(sort.toLowerCase())) {
      builder.orderBy('productos.precio', sort.toUpperCase() as 'ASC' | 'DESC');
    }

    // 📄 PAGINACIÓN
    builder.skip(skip).take(limitNumber);

    // Ejecutar consulta
    const data = await builder.getMany();
    const total = await builder.getCount();

    return {
      data,
      total,
      page: pageNumber,
      limit: limitNumber,
      lastPage: Math.ceil(total / limitNumber),
    };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productoService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateProductoDto: UpdateProductoDto,
  ) {
    return this.productoService.update(+id, updateProductoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productoService.remove(+id);
  }
}
