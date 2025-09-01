// Lọc theo category
export const CategoryFilter = (products, category) => {
  if (!category) return products;
  return products.filter(
    (p) =>
      p.category && 
      p.category.toLowerCase() === category.toLowerCase()
  );
};

// Lọc theo từ khóa tìm kiếm
export const SearchFilter = (products, searchTerm) => {
  if (!searchTerm) return products;
  return products.filter(
    (p) =>
      p.name &&
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

// Lọc theo khoảng giá
export const PriceFilter = (products, minPrice, maxPrice) => {
  return products.filter(
    (p) =>
      typeof p.price === "number" &&
      p.price >= (minPrice || 0) &&
      p.price <= (maxPrice || Infinity)
  );
};