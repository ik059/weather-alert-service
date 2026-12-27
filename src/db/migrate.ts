import { readdir, readFile } from "node:fs/promises";
import { pool } from "./pool";

async function runMigration(file:string) {
    const sql = await readFile(`migrations/${file}`,"utf8")
    const client = await pool.connect()
    try{
        await client.query("BEGIN");
        await client.query(sql);
        await client.query(
            "INSERT INTO schema_migrations (filename) VALUES ($1)",[file]
        )
        await client.query("COMMIT");
        console.log("DONE: ", file)
    } catch(error){
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release()
    }
}

async function main() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
        filename TEXT PRIMARY KEY,
        run_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )`
    )
    const allFiles = await readdir('migrations')
    const files = allFiles.filter((name) => name.endsWith(".sql")).sort();
    const result = await pool.query<{filename:string}>(
        `SELECT filename FROM schema_migrations`,
    );
    const done = new Set(result.rows.map((row)=>row.filename));
    for(const file of files) {
        if(!done.has(file)){
            console.log("Migration will start with file: ", file)
            await runMigration(file)
        }
    }
}

main().catch((error)=>{
    console.error(error)
    process.exitCode = 1
}).finally(() => pool.end)