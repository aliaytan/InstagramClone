export const fetchImages = async () => {
  const response = await fetch('https://picsum.photos/v2/list');
  const images = await response.json();
  return images.map(image => ({
    id: image.id,
    author: image.author,
  }));
};

export const getImageFromId = (id) =>
  `https://picsum.photos/id/${id}/600/600`;