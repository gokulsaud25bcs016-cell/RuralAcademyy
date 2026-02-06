import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, X, Home, BarChart2, User, 
  LogOut, Award, Printer, ChevronLeft, Zap, Trophy, ShieldCheck, Star
} from 'lucide-react';
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isSignUp, setIsSignUp] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [user, setUser] = useState(localStorage.getItem('academy_user') || null);
  const [progress, setProgress] = useState(JSON.parse(localStorage.getItem('academy_progress')) || {});

  useEffect(() => {
    if (user) {
      localStorage.setItem('academy_user', user);
      localStorage.setItem('academy_progress', JSON.stringify(progress));
    }
  }, [user, progress]);

  const printCert = (grade, subject) => {
    const win = window.open('', '_blank');
    win.document.write(`
      <html>
        <body style="margin:0; display:flex; align-items:center; justify-content:center; height:100vh; background:#0b0e14;">
          <div style="border:15px solid #38bdf8; padding:50px; text-align:center; background:#161b22; color:white; font-family:sans-serif; border-radius:20px; border: 2px solid #38bdf8;">
            <h1 style="color:#38bdf8; font-size:3.5rem;">RURAL ACADEMY</h1>
            <p style="letter-spacing:3px; color:#8b949e;">OFFICIAL ACHIEVEMENT CERTIFICATE</p>
            <h2 style="color:#facc15; font-size:2.5rem; margin:20px 0;">${user || 'Student'}</h2>
            <p style="font-size:1.2rem;">Mastered Grade ${grade} - ${subject}</p>
            <p style="margin-top:40px; color:#8b949e;">Verified by GKS Systems</p>
          </div>
        </body>
      </html>
    `);
    win.document.close();
    win.print();
  };

  const curriculum = {
    1: {
      Maths: { t: "Numbers 1-100", p: "Numbers are symbols we use to count. We start at 0 (nothing) and go up. A '10' is a set of ten ones. Shapes like Circles are round like the sun, while Squares have four equal sides like a box.", quiz: "What number comes after 9?" },
      English: { t: "Phonics & Sounds", p: "English has 26 letters. A, E, I, O, U are Vowels. Phonics is the sound letters make. 'C-A-T' slides into 'Cat'. Reading is just talking with your eyes!", quiz: "Name one vowel." },
      Science: { t: "The Five Senses", p: "Your body has tools to see (Eyes), hear (Ears), smell (Nose), taste (Tongue), and touch (Skin). They tell your brain if things are hot, loud, or sweet.", quiz: "Which sense do you use to hear music?" },
      Computer: { t: "Computer Parts", p: "The Monitor is the face, the CPU is the brain, and the Mouse/Keyboard are the hands. Keep water away from the computer!", quiz: "Which part is the 'brain'?" }
    },
    2: {
      Maths: { t: "Addition & Subtraction", p: "Addition is putting things together (10+5=15). Subtraction is taking things away (10-5=5).", quiz: "What is 12 + 8?" },
      English: { t: "Nouns & Rhymes", p: "Nouns name things (School, Apple). Rhyming words sound the same at the end (Cat, Hat).", quiz: "Is 'Book' a noun?" },
      Science: { t: "Plant Life", p: "Plants need Sunlight, Water, and Soil. Roots drink water, and leaves catch sunlight to make food.", quiz: "What do plants need to grow?" },
      Computer: { t: "Typing Basics", p: "The keyboard is for writing. Use the Spacebar for gaps and the Enter key to start a new line.", quiz: "Which is the longest key?" }
    },
    3: {
      Maths: { t: "Multiplication", p: "Multiplication is fast addition. 2 times 3 is just 2+2+2. Division is sharing things equally.", quiz: "What is 2 times 5?" },
      English: { t: "Verbs & Stops", p: "Verbs are action words (run, jump). Punctuation marks like periods (.) tell you when to stop.", quiz: "Find the action: 'The boy runs.'" },
      Science: { t: "The Water Cycle", p: "Water moves in a circle: Sun turns water to gas (Evaporation), gas turns to clouds (Condensation), and rain falls.", quiz: "What are clouds made of?" },
      Computer: { t: "Files & Folders", p: "A File is one document. A Folder is a box where you keep many files together to stay organized.", quiz: "Where do you store files?" }
    },
    4: { Maths: {t: "Fractions", p: "Fractions are parts of a whole. 1/2 is half. The top is the numerator; the bottom is the denominator.", quiz: "What is 1/2 of 4?"}, English: {t: "Adjectives", p: "Adjectives describe things (Big, Blue, Fast).", quiz: "Name an adjective."}, Science: {t: "Matter", p: "Everything is Solid, Liquid, or Gas. Ice is solid, water is liquid, steam is gas.", quiz: "Is water a liquid?"}, Computer: {t: "Digital Art", p: "Use MS Paint to draw. The Bucket tool fills colors.", quiz: "Which tool draws lines?"}},
    5: { Maths: {t: "Decimals", p: "Decimals use a dot to show parts. 0.5 is half. It is like using cents in money.", quiz: "What is 0.5 + 0.5?"}, English: {t: "Tenses", p: "Past (did), Present (doing), or Future (will do).", quiz: "Is 'I will' future or past?"}, Science: {t: "Space", p: "We live on Earth. It travels around the Sun with 7 other planets.", quiz: "How many planets are there?"}, Computer: {t: "The Internet", p: "The Internet connects the world. We use Browsers to look at websites.", quiz: "What is a Browser?"}},
    6: { Maths: {t: "Algebra", p: "Algebra uses letters for missing numbers. If x + 1 = 3, then x is 2.", quiz: "If x + 2 = 5, what is x?"}, English: {t: "Active Voice", p: "Active voice is direct: 'I ate the apple.'", quiz: "Is 'I ran' active?"}, Science: {t: "Cells", p: "Every living thing is made of tiny cells. They are like small bricks that build your body.", quiz: "What are we made of?"}, Computer: {t: "Files", p: ".jpg is a photo, .mp3 is music, and .doc is a document.", quiz: "What is a .jpg?"}},
    7: { Maths: {t: "Ratios", p: "Ratios compare quantities. 2 apples for 1 orange is a ratio of 2:1.", quiz: "Ratio of 4 to 2 is?"}, English: {t: "Idioms", p: "Idioms are funny phrases. 'A piece of cake' means it is very easy!", quiz: "What is an idiom?"}, Science: {t: "Energy", p: "Energy makes things move. Heat and light are types of energy.", quiz: "Is light energy?"}, Computer: {t: "MS Word", p: "Use Word to type. You can make text Bold to make it stand out.", quiz: "What does Bold do?"}},
    8: { Maths: {t: "Angles", p: "Geometry studies angles. A square corner is 90 degrees.", quiz: "A right angle is how many degrees?"}, English: {t: "Clauses", p: "A clause is a group of words with a subject and a verb.", quiz: "Does a clause have a verb?"}, Science: {t: "Microbes", p: "Microbes are tiny. Some help make cheese, some make us sick.", quiz: "Are all microbes bad?"}, Computer: {t: "Logic", p: "'If it is raining, then take an umbrella' is computer logic.", quiz: "Does logic help computers think?"}},
    9: { Maths: {t: "Trig", p: "Trigonometry helps us find lengths using angles. Used to build towers.", quiz: "What shape does Trig use?"}, English: {t: "Literature", p: "Literature is the study of great books and human stories.", quiz: "Is a story literature?"}, Science: {t: "Atoms", p: "Everything is made of atoms. They have a nucleus and electrons.", quiz: "What is an atom?"}, Computer: {t: "Security", p: "Stay safe online. Never share your password!", quiz: "Should you share passwords?"}}
  };

  return (
    <div className="app-container">
      <nav className="nav-bar">
        <div className="nav-logo" onClick={() => setActiveTab('home')}>RURAL<span>ACADEMY</span></div>
        <div className="nav-links">
          <motion.button whileHover={{ scale: 1.1 }} onClick={() => setActiveTab('home')} className={activeTab === 'home' ? 'active' : ''}><Home size={20}/> <span>Home</span></motion.button>
          <motion.button whileHover={{ scale: 1.1 }} onClick={() => {setActiveTab('courses'); setSelectedGrade(null)}} className={activeTab === 'courses' ? 'active' : ''}><BookOpen size={20}/> <span>Courses</span></motion.button>
          <motion.button whileHover={{ scale: 1.1 }} onClick={() => setActiveTab('progress')} className={activeTab === 'progress' ? 'active' : ''}><BarChart2 size={20}/> <span>Progress</span></motion.button>
          {user ? (
            <motion.button whileHover={{ scale: 1.05 }} className="nav-auth-btn" onClick={() => {setUser(null); setActiveTab('auth')}}><LogOut size={20}/> <span>{user}</span></motion.button>
          ) : (
            <motion.button whileHover={{ scale: 1.05 }} className="nav-auth-btn" onClick={() => setActiveTab('auth')}><User size={20}/> <span>Login</span></motion.button>
          )}
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div key="h" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="home-wrapper">
            <section className="hero-section">
              <motion.div initial={{ x: -50 }} animate={{ x: 0 }} className="hero-content">
                <div className="badge">GKS SYSTEMS VERIFIED</div>
                <h1>Empowering Rural <br/><span>Genius</span></h1>
                <p>Zero internet, 100% learning. High-quality education for every student.</p>
                <div className="hero-btns">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="p-btn" onClick={() => setActiveTab('courses')}>Explore Classes</motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="s-btn" onClick={() => setActiveTab('auth')}>Join Community</motion.button>
                </div>
              </motion.div>
              <div className="hero-visual">
                <Trophy size={180} className="main-trophy" />
                <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 3, repeat: Infinity }} className="floating-card c1"><Zap color="#38bdf8"/> <span>Fast Learning</span></motion.div>
                <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 4, repeat: Infinity }} className="floating-card c2"><ShieldCheck color="#10b981"/> <span>Offline Safe</span></motion.div>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'auth' && (
          <motion.div key="a" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="content-page auth-flex">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="auth-card-outer">
              <div className={`auth-slider ${isSignUp ? 'is-shifted' : ''}`}>
                <div className="auth-pane">
                  <h2>Welcome Back</h2>
                  <form onSubmit={(e) => {e.preventDefault(); setUser(e.target.name.value); setActiveTab('home')}}>
                    <div className="input-group">
                      <input name="name" placeholder="Student Name" required />
                      <input type="password" placeholder="Password" required />
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} type="submit" className="f-btn">Sign In</motion.button>
                    <p className="auth-toggle-text">Don't have an account? <span className="c-ptr" onClick={() => setIsSignUp(true)}>Sign Up</span></p>
                  </form>
                </div>
                <div className="auth-pane">
                  <h2>Join Academy</h2>
                  <form onSubmit={(e) => {e.preventDefault(); setUser(e.target.name.value); setActiveTab('home')}}>
                    <div className="input-group">
                      <input name="name" placeholder="Full Name" required />
                      <input type="password" placeholder="Create Password" required />
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} type="submit" className="f-btn">Sign Up</motion.button>
                    <p className="auth-toggle-text">Have an account? <span className="c-ptr" onClick={() => setIsSignUp(false)}>Login</span></p>
                  </form>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {activeTab === 'courses' && (
          <motion.div key="c" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="content-page">
            {!selectedGrade ? (
              <div className="grade-grid">
                {[1,2,3,4,5,6,7,8,9].map(g => (
                  <motion.div whileHover={{ scale: 1.05, borderColor: '#38bdf8' }} key={g} className="g-card" onClick={() => setSelectedGrade(g)}>
                    <h3>{g}</h3><p>Grade</p>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="subject-selector">
                <button className="b-link" onClick={() => setSelectedGrade(null)}><ChevronLeft/> Back</button>
                <div className="sub-grid">
                  {['Maths', 'English', 'Science', 'Computer'].map(s => (
                    <motion.div whileHover={{ y: -5 }} key={s} className="s-card">
                      <Zap color="#38bdf8" />
                      <h4>{s}</h4>
                      <button onClick={() => setSelectedSubject(s)}>Read Lesson</button>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'progress' && (
          <motion.div key="p" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="content-page">
            <h2>Your Achievements</h2>
            <div className="cert-list">
              {Object.keys(progress).map(k => (
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} key={k} className="cert-item">
                  <Award color="#facc15" />
                  <div className="cert-text">Grade {k.split('-')[0]} - {k.split('-')[1]}</div>
                  <motion.button whileTap={{ scale: 0.9 }} onClick={() => printCert(k.split('-')[0], k.split('-')[1])}><Printer/></motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {selectedSubject && (
        <div className="modal-bg">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="modal-inner teacher-modal">
            <div className="modal-head">
              <h3>{curriculum[selectedGrade][selectedSubject].t}</h3>
              <X onClick={() => setSelectedSubject(null)} className="c-ptr"/>
            </div>
            <div className="modal-body scroll-body">
              <div className="teaching-para"><p>{curriculum[selectedGrade][selectedSubject].p}</p></div>
              <div className="quiz-box">
                <h4><Star size={18} color="#facc15"/> Quiz Time!</h4>
                <p>{curriculum[selectedGrade][selectedSubject].quiz}</p>
                <input type="text" placeholder="Type answer..." className="quiz-input" />
              </div>
              <motion.button whileHover={{ scale: 1.02 }} className="done-btn" onClick={() => {
                setProgress(prev => ({...prev, [`${selectedGrade}-${selectedSubject}`]: true}));
                setSelectedSubject(null);
              }}>Finish & Certify</motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default App;