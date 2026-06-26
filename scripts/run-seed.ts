import { getDb } from "../src/db";
import { seed } from "../src/db/seed";

async function main() {
  await seed(getDb());
  console.log("Seed finished.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
