import { Producto } from "../../producto/entities/producto.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('categoria')
export class Categoria {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 250 })
    nombre: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    precio: number;

    @Column({ type: 'int' })
    stock: number;

    @Column({ type: 'varchar', length: 250, nullable: true })
    image: string;

    @Column({ type: 'text', nullable: true })
    detalle: string;

    @Column({ type: 'boolean', default: true })
    estado: boolean;

    @OneToMany(() => Producto, prod => prod.categoria)
    producto: Producto[];
}
