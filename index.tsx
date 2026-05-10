import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";
import { Analytics } from '@vercel/analytics/react';

// --- SVG Icons ---

const CoffeeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
);

const FoodIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12.38c0 3.51 3.5 6.62 8 6.62h4c4.5 0 8-3.11 8-6.62C22 8.86 18.5 5.75 14 5.75h-4C5.5 5.75 2 8.86 2 12.38z"></path></svg>
);

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
);

const MailSentIcon = () => (
    <svg className="mail-sent-icon" viewBox="0 0 100 100">
      <path className="envelope-body" d="M10 30 H90 V70 H10 Z" fill="#FFD700" />
      <path className="envelope-flap" d="M10 30 L50 55 L90 30 Z" fill="#F2C301" />
      <path className="paper" d="M20 35 H80 V60 H20 Z" fill="#FFFFFF" stroke="#4A2C2A" strokeWidth="2" />
      <path className="checkmark" d="M40 50 L50 60 L70 40" stroke="#4CAF50" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);


// --- Data for the products ---

const coffeeBlends = [
  {
    name: "PURE ARABICA",
    description: "100% Pure Arabica beans, sourced from the finest estates to deliver a smooth, aromatic, and rich coffee experience.",
    icon: <CoffeeIcon />,
    price: "200 grams for ₹300",
    category: "coffee",
  },
  {
    name: "Coffee Blend with 20% Chicory",
    description: "A harmonious blend of premium coffee beans and roasted chicory, perfect for a cup that is both bold and well-rounded.",
    icon: <CoffeeIcon />,
    price: "200 grams for ₹230",
    category: "coffee",
  },
  {
    name: "Coffee Blend with 45% Chicory",
    description: "Our signature robust blend. Delivers a strong, traditional flavor, ideal for an authentic coffee experience.",
    icon: <CoffeeIcon />,
    price: "200 grams for ₹230",
    category: "coffee",
  }
];

const nonVegItems = [
  {
    name: "Chicken Biryani",
    description: "Fragrant basmati rice layered with succulent chicken and exotic spices, cooked to perfection in the traditional dum style.",
    icon: <FoodIcon />,
    price: "1 plate for ₹120",
    category: "food",
  },
  {
    name: "Chicken 65",
    description: "Spicy, deep-fried chicken chunks bursting with flavor from curry leaves, ginger, garlic, and red chillies.",
    icon: <FoodIcon />,
    price: "1 plate for ₹100",
    category: "food",
  },
  {
    name: "Rasam Rice with Egg Omelette",
    description: "A comforting meal of tangy rasam mixed with steamed rice, served with a fluffy, savory egg omelette on the side.",
    icon: <FoodIcon />,
    price: "1 plate for ₹100",
    category: "food",
  }
];


// --- React Components ---

const NavigationBar = () => {
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        
        if (isMenuOpen) {
            document.body.classList.add('menu-is-open');
        } else {
            document.body.classList.remove('menu-is-open');
        }

        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.body.classList.remove('menu-is-open');
        };
    }, [isMenuOpen]);

    const toggleMenu = () => setMenuOpen(!isMenuOpen);
    const closeMenu = () => setMenuOpen(false);

    const NavLogo = () => (
        <div className="logo">
            <div className="logo-danny">
                <span>D</span><span>A</span><span>N</span><span>N</span><span>Y</span>
            </div>
            <div className="logo-coffee">
                <span className="line"></span>
                <span>COFFEE</span>
                <span className="line"></span>
            </div>
        </div>
    );

    return (
        <nav className={`app-nav ${isScrolled ? 'is-scrolled' : ''}`}>
            <div className="nav-content">
                <a href="#" className="nav-logo-link" aria-label="Back to top" onClick={closeMenu}>
                    <NavLogo />
                </a>
                <div id="nav-links" className={`nav-links ${isMenuOpen ? 'is-open' : ''}`}>
                    <a href="#coffee" onClick={closeMenu}>Coffee</a>
                    <a href="#food" onClick={closeMenu}>Food</a>
                    <a href="#contact" onClick={closeMenu}>Contact</a>
                </div>
                <button 
                    className="menu-toggle" 
                    onClick={toggleMenu} 
                    aria-label="Toggle navigation menu" 
                    aria-expanded={isMenuOpen}
                    aria-controls="nav-links"
                >
                    {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                </button>
            </div>
        </nav>
    );
};

const OrderModal = ({ itemName, itemPrice, itemCategory, onClose }: { itemName: string; itemPrice: string; itemCategory: string; onClose: () => void; }) => {
  const coffeeQuantities = ["50 grams", "100 grams", "150 grams", "200 grams", "500 grams"];
  const foodQuantities = Array.from({ length: 10 }, (_, i) => `${i + 1} plate${i > 0 ? 's' : ''}`);
  const quantityOptions = itemCategory === 'coffee' ? coffeeQuantities : foodQuantities;

  const [quantity, setQuantity] = useState(quantityOptions[0]);
  const [contactNumber, setContactNumber] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactNumber.trim() && quantity) {
      setIsSubmitted(true);
    } else {
      alert("Please select a quantity and provide a valid contact number.");
    }
  };

  return (
    <div className="order-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="order-modal-title">
      <div className="order-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose} aria-label="Close modal">&times;</button>
        {isSubmitted ? (
          <>
            <div className="modal-animation-container">
              <MailSentIcon />
            </div>
            <h3 id="order-modal-title">Order Request Sent!</h3>
            <p>Thank you for your interest! Your request for <strong>{quantity} &times; {itemName}</strong> has been noted.</p>
            <div className="contact-info">
              <p><strong>Next Step:</strong> Please call us to confirm your order and arrange payment/delivery.</p>
              <a href="tel:+916374284844" className="order-button call-button">
                Call to Confirm Order
              </a>
              <p className="contact-details-footer">
                Or reach us at: <a href="mailto:daniel111rohit@gmail.com">daniel111rohit@gmail.com</a>
              </p>
            </div>
          </>
        ) : (
          <>
            <h3 id="order-modal-title">Place Your Order</h3>
            <div className="order-item-details">
              <p className="item-name">{itemName}</p>
              <p className="item-price">{itemPrice}</p>
            </div>
            <form onSubmit={handleSubmit} className="order-form">
                <div className="form-group">
                    <label htmlFor="quantity">Quantity</label>
                    <div className="select-wrapper">
                      <select
                          id="quantity"
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          required
                      >
                          {quantityOptions.map(option => <option key={option} value={option}>{option}</option>)}
                      </select>
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="contactNumber">Contact Number</label>
                    <input
                        type="tel"
                        id="contactNumber"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        placeholder="Your 10-digit mobile number"
                        required
                        pattern="\d{10}"
                        title="Please enter a valid 10-digit phone number"
                    />
                </div>
                <button type="submit" className="order-button">Confirm Order Request</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};


const IntroAnimation = () => (
  <div className="intro-container" aria-hidden="true">
    <div className="intro-logo">
      <div className="logo-danny">
        <span>D</span><span>A</span><span>N</span><span>N</span><span>Y</span>
      </div>
      <div className="logo-coffee">
        <span className="line"></span>
        <span>COFFEE</span>
        <span className="line"></span>
      </div>
      <div className="logo-verse">22:6</div>
    </div>
    <div className="coffee-burst-effect"></div>
  </div>
);

const ProductCard = ({ name, description, icon, image, price, isActive, onClick, error, inputId, onImageUpload, onOrderClick }: { 
  name: string; 
  description: string; 
  icon: React.ReactNode; 
  image?: string; 
  price?: string; 
  isActive?: boolean;
  onClick?: () => void;
  error?: string;
  inputId: string;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onOrderClick: () => void;
}) => (
  <div 
    className={`product-card ${onClick ? 'is-clickable' : ''} ${isActive ? 'is-active' : ''}`}
    onClick={onClick}
    onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onClick();
        }
    }}
    tabIndex={onClick ? 0 : -1}
    role={onClick ? 'button' : undefined}
    aria-expanded={onClick ? isActive : undefined}
    aria-label={onClick ? `Show price for ${name}` : undefined}
  >
    <div className="product-image-container">
      {error ? (
        <div className="product-image-placeholder" role="alert">
          <p className="image-error-message">{error}</p>
        </div>
      ) : image ? (
        <img src={image} alt={name} className="product-image" />
      ) : (
        <div className="product-image-placeholder" role="status" aria-label="Loading image...">
          <div className="spinner"></div>
        </div>
      )}
      <div className="product-upload-section">
        <label htmlFor={inputId} className="upload-button">
          <UploadIcon />
          <span>Upload photo</span>
        </label>
        <input
          type="file"
          id={inputId}
          accept="image/*"
          onChange={onImageUpload}
          style={{ display: 'none' }}
          aria-label={`Upload a custom image for ${name}`}
        />
      </div>
    </div>
    <div className="product-card-body">
      <div className="product-icon">{icon}</div>
      <div className="product-text-content">
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
      <div className="product-order-section">
        <button onClick={onOrderClick} className="order-button">Order Now</button>
        {price && <p className={`product-price ${!onClick ? 'is-visible' : ''}`} aria-live="polite">{price}</p>}
      </div>
    </div>
  </div>
);

const AnimateOnScroll = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const style = {
    transitionDelay: `${delay}ms`,
  };

  return (
    <div ref={ref} style={style} className={`animate-on-scroll ${isVisible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
};


const App = () => {
  const [introComplete, setIntroComplete] = useState(
    sessionStorage.getItem('introPlayed') === 'true'
  );
  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>({});
  const [generationErrors, setGenerationErrors] = useState<Record<string, string>>({});
  const [activeCoffeeCard, setActiveCoffeeCard] = useState<string | null>(null);
  const [isOrderModalVisible, setOrderModalVisible] = useState(false);
  const [orderItemDetails, setOrderItemDetails] = useState<{name: string, price: string, category: string} | null>(null);

  useEffect(() => {
    if (!introComplete) {
      const introTimer = setTimeout(() => {
        setIntroComplete(true);
        sessionStorage.setItem('introPlayed', 'true');
      }, 4000); 

      return () => clearTimeout(introTimer);
    }
  }, [introComplete]);
  
  const handleOrderClick = (name: string, price: string, category: string) => {
    setOrderItemDetails({ name, price, category });
    setOrderModalVisible(true);
  };

  const handleCloseModal = () => {
    setOrderModalVisible(false);
    setOrderItemDetails(null);
  };


  const handleCoffeeCardClick = (name: string) => {
    setActiveCoffeeCard(prev => (prev === name ? null : name));
  };
  
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, itemName: string) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setGeneratedImages(prev => ({
        ...prev,
        [itemName]: imageUrl
      }));
      setGenerationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[itemName];
        return newErrors;
      });
    }
  };


  useEffect(() => {
    const generateAllImages = async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const allItems = [...coffeeBlends, ...nonVegItems];
      
      const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

      for (const item of allItems) {
        try {
          const prompt = `Professional, high-quality studio photograph of "${item.name}". ${item.description}. The image should be vibrant, appetizing, and well-lit with a clean background, suitable for a premium food and coffee brand menu. Focus on the texture and details of the food/drink.`;
          const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '16:9',
            },
          });
          const base64ImageBytes = response.generatedImages[0].image.imageBytes;
          const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
          
          setGeneratedImages(prevImages => ({
            ...prevImages,
            [item.name]: imageUrl,
          }));
        } catch (err: unknown) {
          console.error(`Error generating image for ${item.name}:`, err);
          let errorMessage = 'Image failed to load. Please refresh.';
          // Check if the error is a rate limit error based on the logged message structure
          if (err && typeof err === 'object' && 'message' in err && typeof err.message === 'string' && err.message.includes('429')) {
            errorMessage = 'Image generation is busy. The quota has been exceeded.';
          }
          setGenerationErrors(prevErrors => ({
            ...prevErrors,
            [item.name]: errorMessage,
          }));
        }
        await sleep(61000); // Increased delay to ~1 minute to avoid rate limiting.
      }
    };

    generateAllImages();
  }, []);

  return (
    <>
      <NavigationBar />
      {!introComplete && <IntroAnimation />}
      {isOrderModalVisible && orderItemDetails && <OrderModal itemName={orderItemDetails.name} itemPrice={orderItemDetails.price} itemCategory={orderItemDetails.category} onClose={handleCloseModal} />}
      <Analytics />
      <div className={`container ${introComplete ? 'is-visible' : ''}`}>
        <header className="app-header">
          <div className="logo">
            <div className="logo-danny">
              <span>D</span><span>A</span><span>N</span><span>N</span><span>Y</span>
            </div>
            <div className="logo-coffee">
              <span className="line"></span>
              <span>COFFEE</span>
              <span className="line"></span>
            </div>
            <div className="logo-verse">22:6</div>
          </div>
        </header>

        <main>
          <section id="coffee" className="product-section">
            <AnimateOnScroll>
              <h2>Our Coffee Blends</h2>
            </AnimateOnScroll>
            <div className="product-grid">
              {coffeeBlends.map((coffee, index) => (
                <AnimateOnScroll key={coffee.name} delay={index * 150}>
                  <ProductCard 
                    {...coffee} 
                    image={generatedImages[coffee.name]}
                    error={generationErrors[coffee.name]}
                    isActive={activeCoffeeCard === coffee.name}
                    onClick={coffee.price ? () => handleCoffeeCardClick(coffee.name) : undefined}
                    inputId={`upload-coffee-${index}`}
                    onImageUpload={(e) => handleImageUpload(e, coffee.name)}
                    onOrderClick={() => handleOrderClick(coffee.name, coffee.price, coffee.category)}
                  />
                </AnimateOnScroll>
              ))}
            </div>
          </section>

          <section id="food" className="product-section">
            <AnimateOnScroll>
              <h2>South Indian Delicacies</h2>
            </AnimateOnScroll>
            <div className="product-grid">
              {nonVegItems.map((item, index) => (
                <AnimateOnScroll key={item.name} delay={index * 150}>
                  <ProductCard 
                    {...item} 
                    image={generatedImages[item.name]}
                    error={generationErrors[item.name]}
                    isActive={false}
                    inputId={`upload-food-${index}`}
                    onImageUpload={(e) => handleImageUpload(e, item.name)}
                    onOrderClick={() => handleOrderClick(item.name, item.price, item.category)}
                  />
                </AnimateOnScroll>
              ))}
            </div>
          </section>
        </main>

        <footer id="contact" className="app-footer">
          <h3>Ready to Order?</h3>
          <p>Contact us for offline orders and experience the authentic taste of home.</p>
          <p><strong>Phone:</strong> +91 6374284844</p>
          <p><strong>Email:</strong> daniel111rohit@gmail.com</p>
        </footer>
      </div>
    </>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);