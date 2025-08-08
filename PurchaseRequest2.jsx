import React, { useState } from 'react';
import '../Components/PurchaseRequest2.css'; // Import the CSS file for styling

const GroceryList = () => {
  const initialItems = [
    'Rice', 'Wheat', 'Oil', 'Vegetables', 'Spices',
    'Sugar', 'Salt', 'Pepper', 'Pulses', 'Chickpeas',
    'Tomatoes', 'Onions', 'Garlic', 'Ginger', 'Potatoes',
    'Carrots', 'Broccoli', 'Lentils', 'Milk', 'Cheese',
    'Yogurt', 'Butter', 'Bread', 'Pasta', 'Rice Flour',
    'Corn Flour', 'Oats', 'Cereal', 'Honey', 'Jam',
    'Peanut Butter', 'Coconut Oil', 'Olive Oil', 'Vinegar',
    'Soy Sauce', 'Ketchup', 'Mustard', 'Mayonnaise', 'Chili Sauce',
    'Herbs', 'Basil', 'Oregano', 'Thyme', 'Parsley',
    'Bay Leaves', 'Cinnamon', 'Nutmeg', 'Cardamom', 'Cloves',
    'Chili Powder', 'Turmeric', 'Curry Powder', 'Paprika', 'Cumin',
    'Vanilla Extract', 'Baking Powder', 'Baking Soda', 'Flour', 'Sugar',
    'Brown Sugar', 'Powdered Sugar', 'Granulated Sugar', 'Confectioners Sugar', 'Cornstarch',
    'Jelly', 'Tortillas', 'Nuts', 'Almonds', 'Walnuts',
    'Cashews', 'Peanuts', 'Dried Fruits', 'Raisins', 'Dates',
    'Fruits', 'Apples', 'Bananas', 'Oranges', 'Grapes',
    'Strawberries', 'Blueberries', 'Pineapple', 'Mango', 'Peach',
    'Watermelon', 'Lemon', 'Lime', 'Coconut', 'Kiwi',
    'Avocado', 'Papaya', 'Pomegranate', 'Cherries', 'Blackberries',
    'Ice Cream', 'Frozen Vegetables', 'Frozen Fruits', 'Chicken', 'Beef',
    'Pork', 'Fish', 'Shrimp', 'Tofu', 'Eggs',
    'Sausages', 'Bacon', 'Ham', 'Canned Beans', 'Canned Tomatoes',
    'Canned Fish', 'Canned Fruits', 'Soups', 'Broths', 'Stock',
    'Frozen Meals', 'Pizza', 'Snack Bars', 'Chips', 'Popcorn',
    'Cookies', 'Candy', 'Chocolate', 'Granola', 'Protein Powder',
  ];

  const [groceryItems, setGroceryItems] = useState(
    initialItems.map(item => ({ name: item, quantity: 0 }))
  );

  const incrementQuantity = (index) => {
    const updatedItems = [...groceryItems];
    updatedItems[index].quantity += 1;
    setGroceryItems(updatedItems);
  };

  const decrementQuantity = (index) => {
    const updatedItems = [...groceryItems];
    if (updatedItems[index].quantity > 0) {
      updatedItems[index].quantity -= 1;
      setGroceryItems(updatedItems);
    }
  };

  return (
    <div className="grocery-container">
      <h1>Day Scholer Mess - Grocery List</h1>
      <div className="grocery-list">
        {groceryItems.map((item, index) => (
          <div className="grocery-item" key={index}>
            <span className="grocery-name">{item.name}</span>
            <div className="quantity-controls">
              <button className="decrement-btn" onClick={() => decrementQuantity(index)}>-</button>
              <span className="quantity">{item.quantity}</span>
              <button className="increment-btn" onClick={() => incrementQuantity(index)}>+</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroceryList;
