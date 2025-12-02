
import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { supabase } from './lib/supabase';
import { AuthState } from './types';
import StarBackground from './components/StarBackground';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import OnboardingTour from './components/OnboardingTour';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Profile from './pages/Profile';
import WorkflowDetails from './pages/WorkflowDetails';
import Admin from './pages/Admin';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Support from './pages/Support';
import Contact from './pages/Contact';
import { Mail } from 'lucide-react';

function App() {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
    profile: null,
    loading: true
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // 1. Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuth(prev => ({ ...prev, user: session?.user ?? null, loading: !!session }));
      if (session?.user) {
        fetchProfile(session.user.id);
        checkOnboardingStatus();
      } else {
        setAuth(prev => ({...prev, loading: false}));
      }
    });

    // 2. Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuth(prev => ({ ...prev, user: session?.user ?? null }));
      if (session?.user) {
        fetchProfile(session.user.id);
        checkOnboardingStatus();
      } else {
        setAuth(prev => ({...prev, profile: null, loading: false}));
        setShowOnboarding(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkOnboardingStatus = () => {
    const hasCompleted = localStorage.getItem('nextemp_onboarding_completed');
    if (!hasCompleted) {
      setTimeout(() => setShowOnboarding(true), 1500);
    }
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('nextemp_onboarding_completed', 'true');
    setShowOnboarding(false);
  };

  const fetchProfile = async (userId: string) => {
    try {
        let { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();
        
        if (error && error.code === 'PGRST116') {
            const { data: newData } = await supabase
                .from('profiles')
                .insert([{ id: userId, email: auth.user?.email }])
                .select()
                .single();
            data = newData;
        }

        setAuth(prev => ({ ...prev, profile: data, loading: false }));
    } catch (error) {
        console.error("Profile fetch error:", error);
        setAuth(prev => ({ ...prev, loading: false }));
    }
  };

  return (
    <HashRouter>
      <div className="min-h-screen text-white relative overflow-hidden flex flex-col">
        <StarBackground />
        
        <Navbar 
          auth={auth} 
          onOpenAuth={() => setIsAuthModalOpen(true)}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <div className="flex-grow">
            <Routes>
            <Route path="/" element={<Home auth={auth} onOpenAuth={() => setIsAuthModalOpen(true)} searchTerm={searchTerm} />} />
            <Route path="/profile" element={<Profile auth={auth} />} />
            <Route path="/workflow/:id" element={<WorkflowDetails auth={auth} onOpenAuth={() => setIsAuthModalOpen(true)} />} />
            <Route path="/admin" element={<Admin auth={auth} />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/support" element={<Support />} />
            <Route path="/contact" element={<Contact />} />
            </Routes>
        </div>

        <ScrollToTop />

        <AuthModal 
          isOpen={isAuthModalOpen} 
          onClose={() => setIsAuthModalOpen(false)} 
        />

        {showOnboarding && (
          <OnboardingTour onComplete={handleOnboardingComplete} />
        )}
        
        {/* Custom Footer */}
        <footer id="main-footer" className="mt-24 relative z-10">
            {/* Visual Separation / Curved Top Effect */}
            <div className="bg-[#050505] rounded-t-[3rem] pt-16 pb-12 border-t border-white/5 relative shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-row justify-between items-start gap-4 sm:gap-12 flex-wrap sm:flex-nowrap">
                    
                    {/* Left Side: Brand & Socials */}
                    <div className="flex flex-col items-start">
                        <Link to="/" className="flex items-center gap-3 mb-6 scale-90 sm:scale-110 origin-left group">
                             <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center transform rotate-90 text-primary transition-transform group-hover:rotate-[100deg]">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 41.24 47.81" className="w-full h-full fill-current">
                                    <path d="m41.24,7.95c0-4.38-3.57-7.95-7.95-7.95s-7.95,3.57-7.95,7.95c0,3.75,2.61,6.89,6.11,7.73,0,.03,0,.05,0,.08,0,3.46-2.83,6.33-6.33,6.33h-11.69v3.65h11.69c5.55,0,10.03-4.48,10.03-9.99,0-.03,0-.05,0-.08,3.5-.83,6.11-3.98,6.11-7.73Zm-7.95,4.3c-2.37,0-4.3-1.93-4.3-4.3s1.93-4.3,4.3-4.3,4.3,1.93,4.3,4.3-1.93,4.3-4.3,4.3-4.3-1.93,4.3-4.3,4.3-4.3-1.93,4.3-4.3,4.3Z"/>
                                    <path d="m9.78,32.13V15.68c3.51-.83,6.13-3.98,6.13-7.73C15.91,3.57,12.34,0,7.95,0S0,3.57,0,7.95c0,3.76,2.62,6.9,6.13,7.73v16.44c-3.51.83-6.13,3.98-6.13,7.73,0,4.38,3.57,7.95,7.95,7.95s7.95-3.57,7.95-7.95c0-3.76-2.62-6.91-6.13-7.73ZM3.65,7.95c0-2.37,1.93-4.3,4.3-4.3s4.3,1.93,4.3,4.3-1.93,4.3-4.3,4.3-4.3-1.93-4.3-4.3Zm4.3,36.21c-2.37,0-4.3-1.93-4.3-4.3s1.93-4.3,4.3-4.3,4.3,1.93,4.3-4.3,4.3,4.3Z"/>
                                </svg>
                            </div>
                            <span className="text-xl sm:text-2xl font-bold text-white tracking-tight">Nex<span className="text-primary">Temp</span></span>
                        </Link>

                        <div className="flex items-center gap-4 mb-6 sm:mb-8">
                            <a 
                                href="https://www.youtube.com/@nextemp_auto" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="group relative w-10 h-10 sm:w-12 sm:h-12 bg-[#121212] rounded-xl flex items-center justify-center border border-white/5 hover:border-red-500/50 hover:bg-red-500/10 transition-all duration-300 shadow-xl hover:shadow-red-900/20"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-gray-400 group-hover:text-red-500 transition-colors fill-current">
                                    <path d="M23,9.71a8.5,8.5,0,0,0-.91-4.13,2.92,2.92,0,0,0-1.72-1A78.36,78.36,0,0,0,12,4.27a78.45,78.45,0,0,0-8.34.3,2.87,2.87,0,0,0-1.46.74c-.9.83-1,2.25-1.1,3.45a48.29,48.29,0,0,0,0,6.48,9.55,9.55,0,0,0,.3,2,3.14,3.14,0,0,0,.71,1.36,2.86,2.86,0,0,0,1.49.78,45.18,45.18,0,0,0,6.5.33c3.5.05,6.57,0,10.2-.28a2.88,2.88,0,0,0,1.53-.78,2.49,2.49,0,0,0,.61-1,10.58,10.58,0,0,0,.52-3.4C23,13.69,23,10.31,23,9.71ZM9.74,14.85V8.66l5.92,3.11C14,12.69,11.81,13.73,9.74,14.85Z"></path>
                                </svg>
                            </a>
                            <a 
                                href="mailto:nextemp.auto@gmail.com" 
                                className="group relative w-10 h-10 sm:w-12 sm:h-12 bg-[#121212] rounded-xl flex items-center justify-center border border-white/5 hover:border-white/50 hover:bg-white/10 transition-all duration-300 shadow-xl"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-gray-400 group-hover:text-white transition-colors fill-current">
                                  <path fillRule="evenodd" d="M1 7.73608C1 5.50593 3.34694 4.05545 5.34164 5.0528L7.44721 6.10558C7.786 6.27498 8 6.62124 8 7.00001V19.5C8 20.0523 7.55228 20.5 7 20.5H4C2.34315 20.5 1 19.1569 1 17.5V7.73608zM4.44721 6.84165C3.78231 6.5092 3 6.9927 3 7.73608V17.5C3 18.0523 3.44772 18.5 4 18.5H6V7.61805L4.44721 6.84165zM23 7.73608C23 5.50593 20.6531 4.05545 18.6584 5.0528L16.5528 6.10558C16.214 6.27498 16 6.62124 16 7.00001V19.5C16 20.0523 16.4477 20.5 17 20.5H20C21.6569 20.5 23 19.1569 23 17.5V7.73608zM19.5528 6.84165C20.2177 6.5092 21 6.9927 21 7.73608V17.5C21 18.0523 20.5523 18.5 20 18.5H18V7.61805L19.5528 6.84165z" clipRule="evenodd"></path>
                                  <path fillRule="evenodd" d="M5.34164 5.0528C3.34694 4.05545 1 5.50593 1 7.73608V9.50001C1 9.87878 1.214 10.225 1.55279 10.3944L11.5528 15.3944C11.8343 15.5352 12.1657 15.5352 12.4472 15.3944L22.4472 10.3944C22.786 10.225 23 9.87878 23 9.50001V7.73608C23 5.50593 20.6531 4.05545 18.6584 5.0528L12 8.38198L5.34164 5.0528Z" clipRule="evenodd"></path>
                                </svg>
                            </a>
                        </div>

                        <p className="text-gray-600 text-xs sm:text-sm font-medium">
                            &copy; {new Date().getFullYear()} NexTemp. <br className="sm:hidden" />All rights reserved.
                        </p>
                    </div>

                    {/* Right Side: Links */}
                    <div className="flex flex-col items-end space-y-3 sm:space-y-4 mt-2 sm:mt-0">
                         <Link to="/about" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm font-medium">About Us</Link>
                         <Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm font-medium">Contact</Link>
                         <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm font-medium">Privacy Policy</Link>
                         <Link to="/support" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm font-medium">Support</Link>
                    </div>

                </div>
            </div>
        </footer>
      </div>
    </HashRouter>
  );
}

export default App;
