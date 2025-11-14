import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePedidoProductoTable1761850073300 implements MigrationInterface {
    name = 'CreatePedidoProductoTable1761850073300';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "pedido_producto" (
                "id" SERIAL NOT NULL,
                "pedidoId" integer NOT NULL,
                "productoId" integer NOT NULL,
                "cantidad" integer NOT NULL,
                CONSTRAINT "PK_97f69aaf286bdd82afbd487e4d5" PRIMARY KEY ("id")
            )
        `);

        await queryRunner.query(`
            ALTER TABLE "pedido_producto"
            ADD CONSTRAINT "FK_pedido_producto_pedido"
            FOREIGN KEY ("pedidoId")
            REFERENCES "pedidos"("id")
            ON DELETE NO ACTION ON UPDATE NO ACTION
        `);

        await queryRunner.query(`
            ALTER TABLE "pedido_producto"
            ADD CONSTRAINT "FK_pedido_producto_producto"
            FOREIGN KEY ("productoId")
            REFERENCES "productos"("id")
            ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "pedido_producto" DROP CONSTRAINT "FK_pedido_producto_producto"`);
        await queryRunner.query(`ALTER TABLE "pedido_producto" DROP CONSTRAINT "FK_pedido_producto_pedido"`);
        await queryRunner.query(`DROP TABLE "pedido_producto"`);
    }
}
