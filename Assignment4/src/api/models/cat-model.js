// In-memory storage for cats (simple array)
const cats = [];

const addCat = (cat) => {
  const newCat = {
    id: cats.length + 1,
    ...cat,
    created_at: new Date().toISOString()
  };
  cats.push(newCat);
  return newCat;
};

const getCats = () => {
  return cats;
};

export { addCat, getCats };
