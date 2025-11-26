import { PedidoProducto } from "../../pedido/entities/pedidoproducto.entity";
import { Categoria } from "../../categoria/entities/categoria.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, JoinColumn } from "typeorm";

@Entity('productos')
export class Producto {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column()
    precio: number;

    @Column()
    stock: number;

    @Column()
    image: string;

    @Column()
    descripcion: string;

    @Column()
    estado: boolean;

    @ManyToOne(() => Categoria, categoria => categoria.producto)
    @JoinColumn({ name: 'categoria_id' }) // <-- LA CLAVE
    categoria: Categoria;

    @OneToMany(() => PedidoProducto, pedprod => pedprod.producto)
    pedidoProducto: PedidoProducto[];
}
