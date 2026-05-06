export function getStockStatus(stock) {
  if (stock === 0) 
    return { label: 'Unavailable', cls: 'stock-none' };
  if (stock === 1) 
    return { label: 'Only 1 left!', cls: 'stock-low' };
  if (stock >= 2 && stock <= 5) 
    return { label: 'Only a few items left', cls: 'stock-few' };
  
  return{ label: 'In stock', cls: 'stock-ok' };
}