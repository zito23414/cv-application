export async function GetInfo() {
  const result = await fetch("https://dummyjson.com/products");

  if (!result.ok) {
    throw new Error("Failed to fetch data");
  }

  const data = await result.json();

  console.log(data.products);

  return data.products;
}
