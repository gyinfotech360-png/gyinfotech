# MSM Stores — How to Update Products & Photos

All categories and items are stored in a single easy-to-edit file:

- **`src/data/products.json`**

Each entry in `src/data/products.json` follows this exact structure:

```json
{
  "category": "Footwear",
  "categoryImage": "/images/categories/footwear.jpg",
  "items": [
    {
      "name": "Men's slippers",
      "description": "Durable everyday rubber & EVA slippers from Walkaroo, VKC, and Paragon.",
      "image": "/images/items/mens-slippers.jpg"
    }
  ]
}
```

## 1. How to Replace Images with Your Own Shop Photos
1. Take clear photos of your products (square or 4:3 landscape works best).
2. Save your photo files inside `public/images/my-photos/` (for example, `public/images/my-photos/bucket.jpg`).
3. Open `src/data/products.json`, find the item you want to update, and change its `"image"` value to:
   ```json
   "image": "/images/my-photos/bucket.jpg"
   ```
4. Save the file! (If any image file is missing or misspelled, the website automatically shows a clean placeholder card with the item name.)

## 2. How to Add a New Item to an Existing Category
1. Open `src/data/products.json`.
2. Find the matching `"category"` block and locate its `"items"` array.
3. Add a new object inside `"items"`:
   ```json
   {
     "name": "Brass Pooja Bell",
     "description": "Traditional solid brass hand bell for daily pooja.",
     "image": "/images/my-photos/pooja-bell.jpg"
   }
   ```

## 3. How to Add a New Category
Add a new category object to the main array in `src/data/products.json`:

```json
{
  "category": "Stationery & School Supplies",
  "categoryImage": "/images/my-photos/stationery-cover.jpg",
  "items": [
    {
      "name": "Notebooks",
      "description": "Ruled and unruled school and office notebooks.",
      "image": "/images/my-photos/notebooks.jpg"
    }
  ]
}
```

## 4. How to Update Store Address, Phone, WhatsApp, and Google Map
- Open `src/components/ContactSection.tsx` and update the address text, phone number, `whatsappNumber` variable, and replace the Google Map placeholder comment block with your Google Maps Embed `<iframe>`.
- Also update `whatsappNumber` in `src/components/FloatingActions.tsx` for the floating WhatsApp button.
