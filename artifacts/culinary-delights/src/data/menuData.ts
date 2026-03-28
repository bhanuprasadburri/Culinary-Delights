export interface MenuItem {
  name: string;
  price: number;
  rating: number;
  img: string;
  category: string;
  description?: string;
  veg?: boolean;
}

export const categories = [
  { id: "vegstarters", label: "Veg Starters", icon: "🥬" },
  { id: "nonvegstarters", label: "Non-Veg Starters", icon: "🍗" },
  { id: "vegbiryani", label: "Veg Biryanis", icon: "🍚" },
  { id: "nonvegbiryani", label: "Non-Veg Biryanis", icon: "🍖" },
  { id: "fastfoods", label: "Fast Foods", icon: "🍔" },
  { id: "softdrinks", label: "Soft Drinks", icon: "🥤" },
  { id: "coffee", label: "Coffee & Tea", icon: "☕" },
  { id: "desserts", label: "Desserts", icon: "🍮" },
];

export const menuItems: MenuItem[] = [
  // Veg Starters (10 items)
  { name: "Paneer Tikka", price: 220, rating: 4.5, img: "https://suhana.com/cdn/shop/articles/paneer-tikka-2-1.png?v=1709544706", category: "vegstarters", veg: true, description: "Grilled cottage cheese marinated in spiced yogurt" },
  { name: "Veg Spring Roll", price: 180, rating: 4.3, img: "https://tandooriflamesmelbourne.com.au/wp-content/uploads/2018/08/Veg-Spring-Roll.png", category: "vegstarters", veg: true, description: "Crispy rolls stuffed with seasoned vegetables" },
  { name: "Gobi Manchurian", price: 190, rating: 4.4, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/gobi-manchurian-cauliflower-manchurian.jpg", category: "vegstarters", veg: true, description: "Cauliflower fritters in Indo-Chinese sauce" },
  { name: "Cheese Balls", price: 210, rating: 4.6, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/cheese-balls.jpg", category: "vegstarters", veg: true, description: "Golden fried cheesy bites with herbs" },
  { name: "Crispy Corn", price: 170, rating: 4.2, img: "https://rakskitchen.net/wp-content/uploads/2022/01/crisp-corn.jpg", category: "vegstarters", veg: true, description: "Sweet corn tossed in spicy seasoning" },
  { name: "Mushroom Tikka", price: 200, rating: 4.3, img: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400", category: "vegstarters", veg: true, description: "Marinated mushrooms grilled to perfection" },
  { name: "Aloo Tikki", price: 120, rating: 4.1, img: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400", category: "vegstarters", veg: true, description: "Spiced potato cakes with chutneys" },
  { name: "Hara Bhara Kabab", price: 160, rating: 4.3, img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400", category: "vegstarters", veg: true, description: "Green pea and spinach kebabs" },
  { name: "Veg Nachos", price: 190, rating: 4.2, img: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400", category: "vegstarters", veg: true, description: "Crispy nachos loaded with salsa and cheese" },
  { name: "Dahi Puri", price: 100, rating: 4.5, img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400", category: "vegstarters", veg: true, description: "Crispy puris filled with yogurt and chutneys" },

  // Non-Veg Starters (10 items)
  { name: "Mutton Kebab", price: 340, rating: 4.7, img: "https://static.toiimg.com/photo/58360750.cms", category: "nonvegstarters", description: "Succulent minced mutton skewers" },
  { name: "Chicken Lollipop", price: 290, rating: 4.5, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtCG5e-r1sFepZitaXc02bRAufqEYNJ8pi3A&s", category: "nonvegstarters", description: "Crispy marinated chicken wings" },
  { name: "Chicken 65", price: 260, rating: 4.6, img: "https://orders.popskitchen.in/storage/2024/09/image-151.png", category: "nonvegstarters", description: "Spicy deep-fried chicken with curry leaves" },
  { name: "Chicken Tikka", price: 280, rating: 4.5, img: "https://5.imimg.com/data5/AH/VS/GLADMIN-59821295/chicken-tikka.png", category: "nonvegstarters", description: "Smoky grilled chicken in tandoor marinade" },
  { name: "Fish Fry", price: 300, rating: 4.4, img: "https://t3.ftcdn.net/jpg/10/21/06/32/360_F_1021063211_U9IZRNcNYIBHdpcoIDZax2Uea44HxWNr.jpg", category: "nonvegstarters", description: "Crispy golden fried fish with coastal spices" },
  { name: "Prawn Koliwada", price: 320, rating: 4.6, img: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400", category: "nonvegstarters", description: "Coastal-style fried prawns with tangy chutney" },
  { name: "Tandoori Chicken", price: 350, rating: 4.8, img: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=400", category: "nonvegstarters", description: "Classic tandoori half chicken, smoky and tender" },
  { name: "Chicken Wings", price: 270, rating: 4.4, img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400", category: "nonvegstarters", description: "Spicy glazed chicken wings with dipping sauce" },
  { name: "Seekh Kabab", price: 310, rating: 4.5, img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400", category: "nonvegstarters", description: "Minced lamb skewers with aromatic spices" },
  { name: "Egg Devil", price: 150, rating: 4.2, img: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400", category: "nonvegstarters", description: "Crispy fried eggs with spiced filling" },

  // Veg Biryanis (10 items)
  { name: "Veg Biryani", price: 220, rating: 4.3, img: "https://png.pngtree.com/thumb_back/fh260/background/20240913/pngtree-highly-detailed-veg-biryani-or-pulav-fried-rice-image_16193333.jpg", category: "vegbiryani", veg: true, description: "Fragrant basmati rice with seasonal vegetables" },
  { name: "Paneer Biryani", price: 240, rating: 4.4, img: "https://feastoncloud9.com/wp-content/uploads/2024/12/Paneer-Tikka-Biryani-.png", category: "vegbiryani", veg: true, description: "Aromatic rice layered with paneer and spices" },
  { name: "Mushroom Biryani", price: 230, rating: 4.2, img: "https://www.thedeliciouscrescent.com/wp-content/uploads/2024/06/Mushroom-Biryani-5-500x375.jpg", category: "vegbiryani", veg: true, description: "Earthy mushroom biryani with herbs" },
  { name: "Kaju Biryani", price: 260, rating: 4.5, img: "https://i.ytimg.com/vi/tOcHOrUUv1E/hq720.jpg", category: "vegbiryani", veg: true, description: "Rich biryani with cashews and saffron" },
  { name: "Jeera Rice", price: 180, rating: 4.1, img: "https://lentillovingfamily.com/wp-content/uploads/2025/08/jeera-rice-1.jpg", category: "vegbiryani", veg: true, description: "Simple aromatic cumin-flavored rice" },
  { name: "Soya Biryani", price: 210, rating: 4.0, img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400", category: "vegbiryani", veg: true, description: "Protein-rich soya chunks biryani" },
  { name: "Peas Pulao", price: 170, rating: 4.1, img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400", category: "vegbiryani", veg: true, description: "Light and aromatic green peas pulao" },
  { name: "Corn Biryani", price: 200, rating: 4.0, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400", category: "vegbiryani", veg: true, description: "Sweet corn and vegetable biryani" },
  { name: "Spinach Rice", price: 190, rating: 4.2, img: "https://images.unsplash.com/photo-1516901121982-4ba67bb5a3e5?w=400", category: "vegbiryani", veg: true, description: "Nutritious palak rice with mild spices" },
  { name: "Curd Rice", price: 130, rating: 4.3, img: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=400", category: "vegbiryani", veg: true, description: "South Indian style cool curd rice" },

  // Non-Veg Biryanis (10 items)
  { name: "Chicken Biryani", price: 280, rating: 4.6, img: "https://buykashmirisaffron.com/wp-content/uploads/2025/02/Saffron-Infused-Chicken-Biryani.png", category: "nonvegbiryani", description: "Classic chicken biryani with saffron" },
  { name: "Mutton Biryani", price: 360, rating: 4.8, img: "https://www.fremontbiryani.com/images/R0NMv9NSMKqyb1R9t9H0pMb61e6wvxh1Ca9U7IJu.jpg", category: "nonvegbiryani", description: "Slow-cooked mutton biryani — a signature dish" },
  { name: "Hyderabadi Biryani", price: 350, rating: 4.3, img: "https://zaikabites.com/wp-content/uploads/2025/07/unnamed-58-e1753324997126.png", category: "nonvegbiryani", description: "Authentic Hyderabadi dum biryani" },
  { name: "Fish Biryani", price: 320, rating: 4.4, img: "https://media.istockphoto.com/id/1409942571/photo/king-fish-biryani-with-raita-served-in-a-golden-dish-isolated-on-dark-background-side-view.jpg?s=612x612", category: "nonvegbiryani", description: "Coastal-style fish biryani with raita" },
  { name: "Prawn Biryani", price: 380, rating: 4.7, img: "https://media.istockphoto.com/id/1949678166/photo/popular-iranian-seafood-pilaf-meygoo-polo-with-herbs-and-prawns-closeup-on-the-plate.jpg?s=612x612", category: "nonvegbiryani", description: "Juicy prawns layered in spiced rice" },
  { name: "Egg Biryani", price: 230, rating: 4.2, img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400", category: "nonvegbiryani", description: "Flavorful egg biryani with boiled eggs" },
  { name: "Lamb Biryani", price: 370, rating: 4.6, img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400", category: "nonvegbiryani", description: "Tender lamb slow-cooked in aromatic rice" },
  { name: "Chicken Dum Biryani", price: 300, rating: 4.7, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400", category: "nonvegbiryani", description: "Sealed pot dum-style chicken biryani" },
  { name: "Crab Biryani", price: 420, rating: 4.5, img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400", category: "nonvegbiryani", description: "Coastal speciality crab biryani" },
  { name: "Turkey Biryani", price: 400, rating: 4.3, img: "https://images.unsplash.com/photo-1516901121982-4ba67bb5a3e5?w=400", category: "nonvegbiryani", description: "Rare turkey layered biryani with whole spices" },

  // Fast Foods (10 items)
  { name: "Margherita Pizza", price: 300, rating: 4.5, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400", category: "fastfoods", veg: true, description: "Wood-fired pizza with fresh mozzarella" },
  { name: "Chicken Burger", price: 180, rating: 4.4, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", category: "fastfoods", description: "Crispy chicken patty with fresh veggies" },
  { name: "French Fries", price: 120, rating: 4.3, img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400", category: "fastfoods", veg: true, description: "Golden crispy fries with seasoning" },
  { name: "Club Sandwich", price: 180, rating: 4.1, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400", category: "fastfoods", veg: true, description: "Triple-decker club sandwich" },
  { name: "Veg Burger", price: 150, rating: 4.2, img: "https://www.vegrecipesofindia.com/wp-content/uploads/2020/12/burger-recipe-1-500x375.jpg", category: "fastfoods", veg: true, description: "Wholesome veggie patty burger" },
  { name: "Peri-Peri Fries", price: 140, rating: 4.4, img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400", category: "fastfoods", veg: true, description: "Spicy peri-peri seasoned fries" },
  { name: "Hotdog", price: 160, rating: 4.0, img: "https://images.unsplash.com/photo-1619740455993-9d622b0e84a2?w=400", category: "fastfoods", description: "Grilled sausage hotdog with mustard" },
  { name: "Pasta Arrabiata", price: 220, rating: 4.3, img: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400", category: "fastfoods", veg: true, description: "Spicy tomato pasta with fresh herbs" },
  { name: "Chicken Wrap", price: 200, rating: 4.4, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400", category: "fastfoods", description: "Grilled chicken wrap with garlic mayo" },
  { name: "Loaded Nachos", price: 250, rating: 4.5, img: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400", category: "fastfoods", veg: true, description: "Nachos loaded with cheese and jalapeños" },

  // Soft Drinks (10 items)
  { name: "Coca Cola", price: 40, rating: 4.2, img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400", category: "softdrinks", veg: true, description: "Classic chilled cola" },
  { name: "Orange Juice", price: 60, rating: 4.0, img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400", category: "softdrinks", veg: true, description: "Freshly squeezed orange juice" },
  { name: "Lemonade", price: 90, rating: 4.3, img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400", category: "softdrinks", veg: true, description: "Refreshing homemade lemonade" },
  { name: "Vanilla Milkshake", price: 120, rating: 4.1, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400", category: "softdrinks", veg: true, description: "Thick & creamy vanilla milkshake" },
  { name: "Pepsi", price: 40, rating: 4.1, img: "https://images-cdn.ubuy.co.in/653b4084f78645645126120e-pepsi-20-fl-oz-bottle.jpg", category: "softdrinks", veg: true, description: "Ice-cold Pepsi cola" },
  { name: "Mango Lassi", price: 110, rating: 4.6, img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400", category: "softdrinks", veg: true, description: "Creamy mango and yogurt lassi" },
  { name: "Watermelon Juice", price: 80, rating: 4.4, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400", category: "softdrinks", veg: true, description: "Fresh chilled watermelon juice" },
  { name: "Mint Limeade", price: 90, rating: 4.5, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400", category: "softdrinks", veg: true, description: "Cooling mint and lime cooler" },
  { name: "Apple Juice", price: 70, rating: 4.0, img: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=400", category: "softdrinks", veg: true, description: "Chilled fresh apple juice" },
  { name: "Rose Sherbat", price: 60, rating: 4.3, img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400", category: "softdrinks", veg: true, description: "Sweet rose-flavoured chilled drink" },

  // Coffee & Tea (10 items)
  { name: "Espresso", price: 120, rating: 4.4, img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400", category: "coffee", veg: true, description: "Strong Italian-style espresso shot" },
  { name: "Cappuccino", price: 150, rating: 4.5, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400", category: "coffee", veg: true, description: "Espresso with steamed milk foam" },
  { name: "Café Latte", price: 160, rating: 4.6, img: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?w=400", category: "coffee", veg: true, description: "Smooth espresso with velvety milk" },
  { name: "Masala Tea", price: 80, rating: 4.3, img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400", category: "coffee", veg: true, description: "Aromatic Indian spiced chai" },
  { name: "Green Tea", price: 90, rating: 4.2, img: "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?w=400", category: "coffee", veg: true, description: "Light and healthy green tea" },
  { name: "Cold Brew", price: 180, rating: 4.5, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400", category: "coffee", veg: true, description: "Slow-steeped cold brew coffee" },
  { name: "Mocha", price: 170, rating: 4.4, img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400", category: "coffee", veg: true, description: "Espresso with rich chocolate and milk" },
  { name: "Iced Coffee", price: 150, rating: 4.3, img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400", category: "coffee", veg: true, description: "Chilled black coffee over ice" },
  { name: "Chamomile Tea", price: 100, rating: 4.2, img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400", category: "coffee", veg: true, description: "Soothing chamomile flower tea" },
  { name: "Filter Coffee", price: 70, rating: 4.6, img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400", category: "coffee", veg: true, description: "Traditional South Indian filter coffee" },

  // Desserts (10 items)
  { name: "Ice Cream", price: 80, rating: 4.5, img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400", category: "desserts", veg: true, description: "Creamy scoops of your favourite flavour" },
  { name: "Gulab Jamun", price: 70, rating: 4.4, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmju4uM5fhdWLhk0I1BO_Ehn7d9OJkY4Lnmw&s", category: "desserts", veg: true, description: "Soft milk dumplings in rose syrup" },
  { name: "Cheesecake", price: 180, rating: 4.6, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400", category: "desserts", veg: true, description: "New York style cheesecake with berry coulis" },
  { name: "Brownie Sundae", price: 150, rating: 4.6, img: "https://www.cookwithkushi.com/wp-content/uploads/2017/01/sizzling_brownie_sundae_ice_cream.jpg", category: "desserts", veg: true, description: "Warm brownie with a scoop of ice cream" },
  { name: "Fruit Salad", price: 80, rating: 4.2, img: "https://images.unsplash.com/photo-1568158879083-c42860933d7c?w=400", category: "desserts", veg: true, description: "Fresh seasonal fruits with honey drizzle" },
  { name: "Rasmalai", price: 90, rating: 4.7, img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400", category: "desserts", veg: true, description: "Chilled paneer dumplings in saffron milk" },
  { name: "Kheer", price: 100, rating: 4.5, img: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=400", category: "desserts", veg: true, description: "Creamy rice pudding with cardamom" },
  { name: "Tiramisu", price: 200, rating: 4.7, img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400", category: "desserts", veg: true, description: "Classic Italian coffee dessert" },
  { name: "Ras Malai", price: 90, rating: 4.6, img: "https://images.unsplash.com/photo-1571167530149-c1105da4c2c0?w=400", category: "desserts", veg: true, description: "Soft paneer in creamy saffron sauce" },
  { name: "Mango Kulfi", price: 110, rating: 4.5, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400", category: "desserts", veg: true, description: "Traditional Indian mango ice cream" },
];
