import { ensureLocalDatabase } from "../src/db";

async function main() {
  await ensureLocalDatabase();
  console.log("Local database ready (.data/cirque-ego)");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
