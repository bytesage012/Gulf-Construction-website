import React, { useState, useEffect } from 'react';
import { Menu, Search, X, ChevronDown, Linkedin, Facebook, Twitter, Youtube, User, ChevronRight } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from './constants';
import { NavItem, MegaMenuItem } from '../../types';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [activeFeatureTab, setActiveFeatureTab] = useState<string>('0');
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [isSticky, setIsSticky] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      // Offset for when the nav should stick
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setExpandedMobileMenu(null);
  }, [location]);

  const handleMegaMenuEnter = (label: string) => {
    setActiveMegaMenu(label);
  };

  const handleMegaMenuLeave = () => {
    setActiveMegaMenu(null);
  };

  const toggleMobileSubmenu = (label: string) => {
    setExpandedMobileMenu(expandedMobileMenu === label ? null : label);
  };

  const isExternalLink = (url: string) => url.startsWith('http') || url.startsWith('www');

  return (
    <>
      {/* Top Bar - Hidden on small mobile to reduce clutter */}
      <div className="bg-gc-light border-b border-gray-200 hidden md:block">
        <div className="container mx-auto px-6 py-2">
            <div className="flex justify-between items-center text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-4">
                <span className="font-bold text-slate-800">Thursday, February 19, 2026</span>
                <span className="w-px h-3 bg-gray-300 hidden sm:block"></span>
                <div className="hidden sm:flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">MEDIA SPONSORS</span>
                    <img src="https://gulfconstructiononline.com/ads/AlupcoLogo2025.jpg" alt="Alupco" className="h-5" />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex gap-3 border-r border-gray-300 pr-4">
                    <a href="https://web.facebook.com/GulfConstructionOnline/" aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="hover:text-gc-red transition-colors"><Facebook size={14} /></a>
                    <a href="https://twitter.com/gulf_const" aria-label="Twitter" target="_blank" rel="noopener noreferrer" className="hover:text-gc-red transition-colors"><Twitter size={14} /></a>
                    <a href="https://www.linkedin.com/showcase/gulf-construction-magazine/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="hover:text-gc-red transition-colors"><Linkedin size={14} /></a>
                    <a href="https://www.youtube.com/channel/UCbZv4-uRnZvdRgRsRjBl2RQ" aria-label="YouTube" target="_blank" rel="noopener noreferrer" className="hover:text-gc-red transition-colors"><Youtube size={14} /></a>
                </div>
                <Link to="/Login" className="hover:text-gc-red flex items-center gap-1 font-bold text-slate-800 uppercase tracking-wider text-[10px]">
                   <User size={12} /> Sign In
                </Link>
            </div>
            </div>
        </div>
      </div>

      {/* Branding Area */}
      <div className="bg-white py-4 md:py-8 transition-all duration-300 hidden lg:block">
        <div className="container mx-auto px-6 flex justify-center lg:justify-between items-center relative">
            <Link to="/" className="block">
                <img 
                    src="https://gulfconstructiononline.com/Content/img/gclogo_1.png" 
                    alt="Gulf Construction" 
                    className="h-10 md:h-16 lg:h-20 transition-all duration-500 w-auto"
                    width="300"
                    height="80" 
                />
            </Link>
            <div className="hidden lg:block">
                 {/* Ad Placeholder */}
                 <div className="w-[600px] xl:w-[728px] h-[90px] bg-gray-50 flex items-center justify-center text-gray-300 text-xs font-medium border border-dashed border-gray-200 tracking-widest uppercase">
                    Advertisement Space
                 </div>
            </div>
        </div>
      </div>

      {/* Sticky Navigation Bar */}
      <div className={`w-full z-50 transition-all duration-300 ${isSticky ? 'fixed top-0 left-0 shadow-lg' : 'relative'}`}>
        <div className="bg-gc-red text-white shadow-sm border-t border-red-700">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex justify-between items-center h-14 md:h-12">
                    
                    {/* Mobile: Menu Toggle & Logo */}
                    <div className="flex lg:hidden items-center gap-4">
                        <button 
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="text-white focus:outline-none hover:bg-white/10 p-2 rounded-full transition-colors"
                            aria-label="Open Menu"
                        >
                            <Menu size={24} />
                        </button>
                        <Link to="/" className="block bg-white px-2 py-1 rounded-sm">
                            <img 
                                src="https://gulfconstructiononline.com/Content/img/gclogo_1.png" 
                                alt="Gulf Construction" 
                                className="h-6" 
                            />
                        </Link>
                    </div>

                     {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-6 xl:gap-8 h-full">
                        {NAV_ITEMS.map((item) => (
                        <div 
                            key={item.label} 
                            className="relative h-full flex items-center group"
                            onMouseEnter={() => handleMegaMenuEnter(item.label)}
                            onMouseLeave={handleMegaMenuLeave}
                        >
                            {isExternalLink(item.href) || item.href === '#' ? (
                                <a 
                                href={item.href}
                                onClick={(e) => item.href === '#' && e.preventDefault()}
                                className="text-[11px] xl:text-xs font-bold text-white hover:text-red-100 uppercase tracking-widest transition-colors flex items-center gap-1 h-full border-b-[3px] border-transparent hover:border-white cursor-pointer py-1"
                                >
                                {item.label}
                                {(item.type === 'mega' || item.type === 'dropdown') && <ChevronDown size={10} />}
                                </a>
                            ) : (
                                <NavLink 
                                to={item.href}
                                className={({ isActive }) => 
                                    `text-[11px] xl:text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-1 h-full border-b-[3px] py-1 ${
                                        isActive 
                                        ? 'text-white border-white' 
                                        : 'text-white border-transparent hover:border-white hover:text-red-100'
                                    }`
                                }
                                >
                                {item.label}
                                {(item.type === 'mega' || item.type === 'dropdown') && <ChevronDown size={10} />}
                                </NavLink>
                            )}

                            {/* Simple Dropdown */}
                            {item.type === 'dropdown' && (
                                <div className="absolute top-full left-0 w-64 bg-white shadow-xl border-t-4 border-gc-red opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50 text-slate-800 max-h-[80vh] overflow-y-auto">
                                    <ul className="py-2">
                                        {item.children?.map(child => (
                                            <li key={child.label}>
                                                {isExternalLink(child.href) ? (
                                                    <a href={child.href} className="block px-5 py-3 text-xs font-bold uppercase hover:bg-gc-red hover:text-white border-b border-gray-50 last:border-0 transition-colors">
                                                        {child.label}
                                                    </a>
                                                ) : (
                                                    <NavLink 
                                                        to={child.href} 
                                                        className={({ isActive }) => 
                                                            `block px-5 py-3 text-xs font-bold uppercase border-b border-gray-50 last:border-0 transition-colors ${
                                                                isActive 
                                                                ? 'bg-red-50 text-gc-red' 
                                                                : 'hover:bg-gc-red hover:text-white text-slate-700'
                                                            }`
                                                        }
                                                    >
                                                        {child.label}
                                                    </NavLink>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Mega Menu */}
                            {item.type === 'mega' && item.label === 'Features' && (
                            <div className="absolute top-full left-0 w-full lg:w-[900px] xl:w-[1100px] max-w-[95vw] bg-white shadow-2xl border-t-4 border-gc-red opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50 text-slate-800 rounded-b-sm">
                                <div className="flex h-[500px]">
                                    {/* Vertical Tabs */}
                                    <div className="w-1/4 bg-slate-50 overflow-y-auto border-r border-gray-200 py-3 scrollbar-thin">
                                        {item.megaContent?.map((megaItem: MegaMenuItem) => (
                                            <button
                                                key={megaItem.id}
                                                onMouseEnter={() => setActiveFeatureTab(megaItem.id)}
                                                className={`w-full text-left px-6 py-3 text-xs font-bold uppercase tracking-wide border-l-[3px] transition-all ${activeFeatureTab === megaItem.id ? 'bg-white border-gc-red text-gc-red shadow-sm' : 'border-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-800'}`}
                                            >
                                                {megaItem.label}
                                            </button>
                                        ))}
                                    </div>
                                    
                                    {/* Content Area */}
                                    <div className="w-3/4 p-8 bg-white overflow-y-auto scrollbar-thin">
                                        {item.megaContent?.map((megaItem: MegaMenuItem) => (
                                            <div key={megaItem.id} className={`${activeFeatureTab === megaItem.id ? 'block' : 'hidden'} animate-fadeIn`}>
                                                <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-3">
                                                    <h3 className="text-xl font-serif font-bold text-slate-900">{megaItem.label}</h3>
                                                    <Link to={megaItem.href} className="text-xs font-bold text-gc-red uppercase flex items-center gap-1 hover:underline">
                                                        View Section <ChevronRight size={14} />
                                                    </Link>
                                                </div>
                                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                                    {megaItem.content?.map(article => (
                                                        <Link key={article.id} to={`/Article/${article.id}`} className="group block">
                                                            <div className="aspect-[4/3] overflow-hidden bg-gray-100 mb-3 rounded-sm relative">
                                                                <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                                                            </div>
                                                            <span className="text-[10px] font-bold text-gc-red uppercase tracking-wider mb-1 block truncate opacity-80">{article.category}</span>
                                                            <h4 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-gc-red transition-colors line-clamp-3 font-serif">{article.title}</h4>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            )}
                        </div>
                        ))}
                    </nav>

                    {/* Search Icon */}
                    <div className="flex items-center text-white/90 hover:text-white cursor-pointer border-l border-white/20 pl-4 ml-4 h-6">
                        <Search size={20} />
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-0 z-[100] lg:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {/* Backdrop */}
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
        
        {/* Drawer */}
        <div className={`absolute top-0 left-0 bottom-0 w-[85vw] max-w-sm bg-white shadow-2xl transform transition-transform duration-300 flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-white">
                 <img src="https://gulfconstructiononline.com/Content/img/gclogo_1.png" alt="Gulf Construction" className="h-8" />
                 <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-gc-red p-2 hover:bg-slate-50 rounded-full transition-colors">
                     <X size={24} />
                 </button>
            </div>
            
            <nav className="flex-1 overflow-y-auto py-2">
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="border-b border-gray-50 last:border-0">
                    <div 
                        className="flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-slate-50 transition-colors"
                        onClick={() => {
                            if (item.type !== 'simple') {
                                toggleMobileSubmenu(item.label);
                            } else if (!isExternalLink(item.href) && item.href !== '#') {
                                // For simple links, just close menu (NavLink handles navigation)
                                setIsMobileMenuOpen(false);
                            }
                        }}
                    >
                        {isExternalLink(item.href) || item.href === '#' ? (
                            <span className={`text-sm font-bold uppercase tracking-wide ${expandedMobileMenu === item.label ? 'text-gc-red' : 'text-slate-800'}`}>
                                {item.label}
                            </span>
                        ) : (
                            <NavLink 
                                to={item.href}
                                className={({ isActive }) => 
                                    `text-sm font-bold uppercase tracking-wide block flex-1 ${
                                        isActive ? 'text-gc-red' : 'text-slate-800'
                                    }`
                                }
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item.label}
                            </NavLink>
                        )}
                        
                        {(item.type === 'dropdown' || item.type === 'mega') && (
                            <ChevronDown 
                                size={16} 
                                className={`text-slate-400 transition-transform duration-200 ${expandedMobileMenu === item.label ? 'rotate-180 text-gc-red' : ''}`} 
                            />
                        )}
                    </div>

                    {/* Mobile Submenu */}
                    <div className={`bg-slate-50 overflow-hidden transition-all duration-300 ease-in-out ${expandedMobileMenu === item.label ? 'max-h-[1000px] border-t border-gray-100' : 'max-h-0'}`}>
                        {item.type === 'dropdown' && item.children && (
                            <ul className="py-2 px-6 space-y-1">
                                {item.children.map(child => (
                                    <li key={child.label}>
                                        <NavLink 
                                            to={child.href} 
                                            className={({ isActive }) => 
                                                `block py-2.5 text-xs font-bold text-slate-600 hover:text-gc-red border-l-2 pl-3 ${
                                                    isActive ? 'text-gc-red border-gc-red' : 'border-transparent'
                                                }`
                                            }
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {child.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        )}
                        
                        {/* Simplified Feature Mega Menu for Mobile */}
                        {item.type === 'mega' && item.megaContent && (
                            <ul className="py-2 px-6 space-y-1">
                                {item.megaContent.map(megaItem => (
                                    <li key={megaItem.label}>
                                        <NavLink 
                                            to={megaItem.href} 
                                            className="block py-2.5 text-xs font-bold text-slate-600 hover:text-gc-red border-l-2 border-transparent hover:border-gc-red pl-3"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {megaItem.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
              ))}
            </nav>
            
            <div className="p-6 bg-slate-50 border-t border-gray-200">
                <Link to="/Login" className="flex items-center justify-center gap-2 w-full py-3 bg-white border border-slate-200 rounded-sm text-sm font-bold text-slate-800 uppercase hover:bg-slate-100 transition-colors mb-4" onClick={() => setIsMobileMenuOpen(false)}>
                    <User size={16} /> Sign In
                </Link>
                <div className="flex gap-6 justify-center text-slate-400">
                    <a href="#" aria-label="Facebook" className="hover:text-gc-red transition-colors"><Facebook size={20} /></a>
                    <a href="#" aria-label="Twitter" className="hover:text-gc-red transition-colors"><Twitter size={20} /></a>
                    <a href="#" aria-label="LinkedIn" className="hover:text-gc-red transition-colors"><Linkedin size={20} /></a>
                    <a href="#" aria-label="YouTube" className="hover:text-gc-red transition-colors"><Youtube size={20} /></a>
                </div>
            </div>
        </div>
      </div>
    </>
  );
};

export default Header;