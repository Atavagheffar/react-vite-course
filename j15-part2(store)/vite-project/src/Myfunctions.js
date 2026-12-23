const searchdata = (products, search) => {
  if (!search) return products;
  const temp = products.filter((item) =>
    item.title.toLowerCase().trim().includes(search),
  );
  return temp;
};

const categorydata = (products, category) => {
  if (!category) return products;
  const temp = products.filter((item) => item.category == category);
  return temp;
};
export { searchdata, categorydata };
