const express = require("express");
const fileSystemPromises = require("fs/promises");
const path = require("path");

const expressApplication = express();
const serverPort = 8055;

const restaurantDataFilePath = path.join(__dirname, "data", "data.json");

expressApplication.use(express.json());

expressApplication.use((request, response, next) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS") {
    return response.sendStatus(204);
  }

  next();
});

const readRestaurantData = async () => {
  const rawFileContents = await fileSystemPromises.readFile(
    restaurantDataFilePath,
    "utf-8",
  );
  return JSON.parse(rawFileContents);
};

expressApplication.get("/restaurants", async (request, response) => {
  try {
    const restaurantsData = await readRestaurantData();
    response.json(restaurantsData);
  } catch {
    response.status(500).json({ error: "Failed to load restaurants" });
  }
});

expressApplication.get("/restaurant/:id", async (request, response) => {
  const restaurantId = request.params.id;

  if (!restaurantId) {
    return response.status(400).json({ error: "Invalid restaurant id" });
  }

  try {
    const restaurantsData = await readRestaurantData();

    const foundRestaurant = restaurantsData.find(
      (restaurantItem) => String(restaurantItem.id) === restaurantId,
    );

    if (!foundRestaurant) {
      return response.status(404).json({ error: "Restaurant not found" });
    }

    response.json(foundRestaurant);
  } catch {
    response.status(500).json({ error: "Failed to load restaurant" });
  }
});

expressApplication.get("/restaurant/:id/reviews", async (request, response) => {
  const restaurantId = request.params.id;

  if (!restaurantId) {
    return response.status(400).json({ error: "Invalid restaurant id" });
  }

  try {
    const restaurantsData = await readRestaurantData();

    const foundRestaurant = restaurantsData.find(
      (restaurantItem) => String(restaurantItem.id) === restaurantId,
    );

    if (!foundRestaurant) {
      return response.status(404).json({ error: "Restaurant not found" });
    }

    const restaurantReviews = Array.isArray(foundRestaurant.reviews)
      ? foundRestaurant.reviews
      : [];

    response.json(restaurantReviews);
  } catch {
    response.status(500).json({ error: "Failed to load reviews" });
  }
});

expressApplication.get("/cuisines", async (request, response) => {
  try {
    const restaurantsData = await readRestaurantData();

    const cuisines = Array.from(
      new Set(
        restaurantsData
          .map((r) => (r.cuisine ?? "").trim())
          .filter((c) => c.length > 0),
      ),
    ).sort((a, b) => a.localeCompare(b));

    response.json(cuisines);
  } catch {
    response.status(500).json({ error: "Failed to load cuisines" });
  }
});
const writeRestaurantData = async (restaurantsData) => {
  await fileSystemPromises.writeFile(
    restaurantDataFilePath,
    JSON.stringify(restaurantsData, null, 2),
    "utf-8",
  );
};

expressApplication.post(
  "/restaurant/:id/reviews",
  async (request, response) => {
    const restaurantId = request.params.id;

    try {
      const restaurantsData = await readRestaurantData();

      const restaurantIndex = restaurantsData.findIndex(
        (restaurantItem) => String(restaurantItem.id) === String(restaurantId),
      );

      if (restaurantIndex === -1) {
        return response.status(404).json({ error: "Restaurant not found" });
      }

      const createdReview = {
        id: Date.now(),
        restaurantId: Number(restaurantId),
        user: {
          id: Date.now(),
          name: String(request.body?.name ?? "").trim(),
        },
        rating: Number(request.body?.rating),
        comment: String(request.body?.review ?? "").trim(),
        createdAt: new Date().toISOString(),
      };

      if (
        !createdReview.user.name ||
        !createdReview.comment ||
        !Number.isFinite(createdReview.rating) ||
        createdReview.rating < 1 ||
        createdReview.rating > 5
      ) {
        return response.status(400).json({ error: "Invalid review data" });
      }

      const existingReviews = Array.isArray(
        restaurantsData[restaurantIndex].reviews,
      )
        ? restaurantsData[restaurantIndex].reviews
        : [];

      restaurantsData[restaurantIndex].reviews = [
        ...existingReviews,
        createdReview,
      ];

      await writeRestaurantData(restaurantsData);

      return response.status(201).json(createdReview);
    } catch {
      return response.status(500).json({ error: "Failed to save review" });
    }
  },
);

expressApplication.listen(serverPort, () => {
  console.log(`Backend running on http://localhost:${serverPort}`);
});
