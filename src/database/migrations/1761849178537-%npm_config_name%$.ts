import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateClientesPedidosTables1761849178537 implements MigrationInterface {
    name = 'CreateClientesPedidosTables1761849178537';

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Crear tabla de clientes
        await queryRunner.query(`
            CREATE TABLE "clientes" (
                "id" SERIAL NOT NULL,
                "nombre_completo" character varying NOT NULL,
                "dni" character varying NOT NULL,
                "telefono" character varying NOT NULL,
                CONSTRAINT "PK_d76bf3571d906e4e86470482c08" PRIMARY KEY ("id")
            )
        `);

        // Crear tabla de pedidos con relación a clientes
        await queryRunner.query(`
            CREATE TABLE "pedidos" (
                "id" SERIAL NOT NULL,
                "fecha" character varying NOT NULL,
                "estado" integer NOT NULL,
                "observaciones" character varying NOT NULL,
                "clienteId" integer,
                CONSTRAINT "PK_ebb5680ed29a24efdc586846725" PRIMARY KEY ("id")
            )
        `);

        // Agregar clave foránea clienteId → clientes.id
        await queryRunner.query(`
            ALTER TABLE "pedidos"
            ADD CONSTRAINT "FK_485346a40b61bb8ae3a98f5400c"
            FOREIGN KEY ("clienteId") REFERENCES "clientes"("id")
            ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Eliminar relaciones y tablas en orden inverso
        await queryRunner.query(`ALTER TABLE "pedidos" DROP CONSTRAINT "FK_485346a40b61bb8ae3a98f5400c"`);
        await queryRunner.query(`DROP TABLE "pedidos"`);
        await queryRunner.query(`DROP TABLE "clientes"`);
    }
}

