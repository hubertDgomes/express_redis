import productsModels from "../models/productsModels.js";
import client from "../config/redisClient.js";
const addProducts = async (req, res) => {
  const { name, price, isAvail, tag } = req.body;
  if (!name || !price) {
    return res.status(404).json({ message: "Enter name and price at least!" });
  }

  try {
    const productsAdd = productsModels({
      name,
      price,
      isAvail,
      tag,
    });
    await productsAdd.save();
    return res.status(200).json({ message: "The product has been added!" });
  } catch (err) {
    return res.status(500).json({ message: "The product has not been added!" });
  }
};

const getProducts = async (req, res) => {
  try {
    const cacheKey = "products:all";

    // 1. Check Redis
    const cached = await client.get(cacheKey);
    if (cached) {
      return res.json({ source: "redis", data: JSON.parse(cached) });
    }

    // 2. Cache miss → query MongoDB
    const products = await productsModels.find();

    // 3. Store in Redis for 60 seconds
    await client.set(cacheKey, JSON.stringify(products), { EX: 20 });
    res.json({ source: "mongodb", data: products });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "The products have not been fetched!" });
  }
};

export { addProducts, getProducts };
