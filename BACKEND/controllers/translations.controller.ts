export type Language = "en" | "hi" | "mr" | "ml" | "ta" | "te" | "gu";

export const languages: { code: Language; name: string; nativeName: string }[] =
  [
    { code: "en", name: "English", nativeName: "English" },
    { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
    { code: "mr", name: "Marathi", nativeName: "मराठी" },
    { code: "ml", name: "Malayalam", nativeName: "മലയാളം" },
    { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
    { code: "te", name: "Telugu", nativeName: "తెలుగు" },
    { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી" },
  ];

type TranslationTree = {
  [key: string]: string | TranslationTree;
};

type Translations = {
  [lang in Language]: TranslationTree;
};

const en = {
  app: {
    name: "One Nation, One Athlete",
  },
  login: {
    pageTitle: "Login",
    metaDescription: "Log in to your One Nation, One Athlete account.",
    title: "Welcome Back",
    subtitle: "Don't have an account?",
    signupLink: "Sign up",
    or: "OR",
  },
  register: {
    pageTitle: "Sign Up",
    metaDescription: "Create an account with One Nation, One Athlete to start your journey.",
    title: "Create an Account",
    subtitle: "Already have an account?",
    loginLink: "Log in",
    or: "OR",
  },
  home: {
    pageTitle: "One Nation, One Athlete | Fair Athlete Management",
    metaDescription: "Reimagining athlete management with fairness, access, and inclusivity. Join a platform designed for athletes, coaches, and sponsors to connect and grow.",
    hero: {
      title: "Unleash Your Potential.",
      subtitle: "One Platform for Every Athlete.",
      description: "\"One Nation, One Athlete\" is revolutionizing athlete management by providing fair, inclusive, and powerful tools for athletes, coaches, and sponsors.",
      joinButton: "Join Now",
      loginButton: "Member Login",
    },
    features: {
      sectionTitle: "The Future of Athlete Management",
      sectionSubtitle: "Everything you need to succeed, all in one place.",
      personalizedTraining: {
        title: "Personalized Training",
        description: "AI-powered workout plans and a vast library of training videos tailored to your goals and sport.",
      },
      coachSponsorDiscovery: {
        title: "Coach & Sponsor Discovery", 
        description: "Connect with top-tier coaches for personalized guidance and find sponsors to support your journey.",
      },
      injuryPrevention: {
        title: "Injury Prevention & Recovery",
        description: "Access expert advice, recovery tips, and connect with sports doctors to stay in peak condition.",
        linkText: "Explore Recovery Center",
      },
      fairInclusive: {
        title: "Fair & Inclusive",
        description: "A level playing field for every athlete to showcase their talent and achieve their dreams.",
      },
    },
  },
  dashboard: {
    pageTitle: "Dashboard",
    pageDescription: "Your personal athlete dashboard with performance tracking and training tools.",
    welcome: "Welcome, {displayName}",
    subtitle: "Here's your performance and training overview.",
    editProfile: "Edit Profile",
    editProfileTitle: "Edit Profile",
    editProfileDescription: "Update your athlete profile information and preferences.",
    quickAccess: "Quick Access",
    trainingVideos: "Training Videos",
    myCoach: "My Coach",
    myStats: "My Stats",
    shareCard: "Share Digital Card",
    shareDescription:
      "Share your athlete profile with coaches, sponsors, or the community",
    copyLink: "Copy Link",
    viewAndShare: "View & Share",
    digitalAthleteCard: "Digital Athlete Card",
    generateLinkPrompt: "Generate a shareable link for your athlete profile",
    generateLink: "Generate Link",
  },
  coach: {
    pageTitle: "Coach Dashboard",
    metaDescription: "Manage your athletes, create training plans, and track progress.",
    welcome: "Welcome, {coachName}",
    subtitle: "Your central hub for athlete management and training.",
    tabs: {
      findTalents: "Find Talents",
      myAthletes: "My Athletes",
      trainingPlans: "Training Plans",
      analytics: "Analytics",
    },
  },
  sponsor: {
    pageTitle: "Sponsor Dashboard",
    metaDescription: "Manage your profile, sponsorship requests, conversations, and equipment.",
  },
  admin: {
    pageTitle: "Admin Dashboard",
    metaDescription: "Manage users, view analytics, and oversee platform operations.",
    title: "Admin Dashboard",
    subtitle: "Platform overview and management tools.",
    tabs: {
      analytics: "Analytics",
      users: "User Management",
      doctors: "Doctors",
      sponsorships: "Sponsorships",
      equipment: "Equipment",
    },
  },
  common: {
    submit: "Submit",
    cancel: "Cancel",
    loading: "Loading...",
    error: "An error occurred.",
  },
  auth: {
    error: {
      title: "Authentication Error",
    },
    loading: {
      title: "Authenticating",
    },
    accessDenied: {
      title: "Access Denied",
      message: "Access denied. Your role ({role}) lacks required permissions.",
    },
    loginButton: {
      continueWithGoogle: "Continue with Google",
    },
  },
};

const hi: TranslationTree = {
  app: {
    name: "वन नेशन, वन एथलीट",
  },
  login: {
    pageTitle: "लॉग इन",
    metaDescription: "अपने वन नेशन, वन एथलीट खाते में लॉग इन करें।",
    title: "वापसी पर स्वागत है",
    subtitle: "खाता नहीं है?",
    signupLink: "साइन अप करें",
    or: "या",
  },
  register: {
    pageTitle: "साइन अप",
    metaDescription: "अपनी यात्रा शुरू करने के लिए वन नेशन, वन एथलीट के साथ एक खाता बनाएं।",
    title: "खाता बनाएं",
    subtitle: "पहले से ही एक खाता है?",
    loginLink: "लॉग इन करें",
    or: "या",
  },
  home: {
    pageTitle: "वन नेशन, वन एथलीट | निष्पक्ष एथलीट प्रबंधन",
    metaDescription: "निष्पक्षता, पहुंच और समावेशिता के साथ एथलीट प्रबंधन को नया रूप देना। एथलीट, कोच और प्रायोजकों के लिए डिज़ाइन किए गए प्लेटफॉर्म से जुड़ें और बढ़ें।",
    hero: {
      title: "अपनी क्षमता को उजागर करें।",
      subtitle: "हर एथलीट के लिए एक प्लेटफॉर्म।",
      description: "\"वन नेशन, वन एथलीट\" निष्पक्ष, समावेशी और शक्तिशाली उपकरण प्रदान करके एथलीट प्रबंधन में क्रांति ला रहा है।",
      joinButton: "अभी जुड़ें",
      loginButton: "सदस्य लॉगिन",
    },
    features: {
      sectionTitle: "एथलीट प्रबंधन का भविष्य",
      sectionSubtitle: "सफल होने के लिए आपको जो कुछ भी चाहिए, सब एक ही जगह।",
      personalizedTraining: {
        title: "व्यक्तिगत प्रशिक्षण",
        description: "आपके लक्ष्यों और खेल के अनुकूल AI-संचालित वर्कआउट योजनाएं और प्रशिक्षण वीडियो की विशाल लाइब्रेरी।",
      },
      coachSponsorDiscovery: {
        title: "कोच और प्रायोजक खोज",
        description: "व्यक्तिगत मार्गदर्शन के लिए शीर्ष श्रेणी के कोचों से जुड़ें और अपनी यात्रा का समर्थन करने के लिए प्रायोजक खोजें।",
      },
      injuryPrevention: {
        title: "चोट की रोकथाम और रिकवरी",
        description: "विशेषज्ञ सलाह प्राप्त करें, रिकवरी टिप्स और खेल डॉक्टरों से जुड़कर चरम स्थिति में रहें।",
        linkText: "रिकवरी केंद्र देखें",
      },
      fairInclusive: {
        title: "निष्पक्ष और समावेशी",
        description: "हर एथलीट के लिए अपनी प्रतिभा दिखाने और अपने सपनों को पूरा करने के लिए एक समान अवसर।",
      },
    },
  },
  dashboard: {
    pageTitle: "डैशबोर्ड",
    pageDescription: "प्रदर्शन ट्रैकिंग और प्रशिक्षण उपकरणों के साथ आपका व्यक्तिगत एथलीट डैशबोर्ड।",
    welcome: "स्वागत है, {displayName}",
    subtitle: "यहाँ आपके प्रदर्शन और प्रशिक्षण का अवलोकन है।",
    editProfile: "प्रोफ़ाइल संपादित करें",
    editProfileTitle: "प्रोफ़ाइल संपादित करें",
    editProfileDescription: "अपनी एथलीट प्रोफ़ाइल जानकारी और प्राथमिकताएं अपडेट करें।",
    quickAccess: "त्वरित पहुँच",
    trainingVideos: "प्रशिक्षण वीडियो",
    myCoach: "मेरे कोच",
    myStats: "मेरे आँकड़े",
    shareCard: "डिजिटल कार्ड साझा करें",
    shareDescription:
      "अपनी एथलीट प्रोफ़ाइल कोच, प्रायोजकों या समुदाय के साथ साझा करें",
    copyLink: "लिंक कॉपी करें",
    viewAndShare: "देखें और साझा करें",
    digitalAthleteCard: "डिजिटल एथलीट कार्ड",
    generateLinkPrompt: "अपनी एथलीट प्रोफ़ाइल के लिए एक साझा करने योग्य लिंक जेनरेट करें",
    generateLink: "लिंक जेनरेट करें",
  },
  coach: {
    welcome: "स्वागत है, {coachName}",
    subtitle: "एथलीट प्रबंधन और प्रशिक्षण के लिए आपका केंद्रीय हब।",
  },
  admin: {
    title: "एडमिन डैशबोर्ड",
    subtitle: "प्लेटफॉर्म अवलोकन और प्रबंधन उपकरण।",
  },
  common: {
    submit: "प्रस्तुत करें",
    cancel: "रद्द करें",
    loading: "लोड हो रहा है...",
    error: "एक त्रुटि हुई।",
  },
  auth: {
    error: {
      title: "प्रमाणीकरण त्रुटि",
    },
    loading: {
      title: "प्रमाणीकरण कर रहे हैं",
    },
    accessDenied: {
      title: "पहुंच अस्वीकृत",
      message: "पहुंच अस्वीकृत। आपकी भूमिका ({role}) में आवश्यक अनुमतियां नहीं हैं।",
    },
    loginButton: {
      continueWithGoogle: "Google के साथ जारी रखें",
    },
  },
};

const mr: TranslationTree = {
  app: {
    name: "वन नेशन, वन अथलीट",
  },
  login: {
    pageTitle: "लॉगिन",
    metaDescription: "आपल्या वन नेशन, वन अथलीट खात्यामध्ये लॉगिन करा।",
    title: "परत स्वागत आहे",
    subtitle: "खाते नाही?",
    signupLink: "साइन अप करा",
    or: "किंवा",
  },
  register: {
    pageTitle: "साइन अप",
    metaDescription: "आपला प्रवास सुरू करण्यासाठी वन नेशन, वन अथलीटसह खाते तयार करा।",
    title: "खाते तयार करा",
    subtitle: "आधीच खाते आहे?",
    loginLink: "लॉगिन करा",
    or: "किंवा",
  },
  home: {
    pageTitle: "वन नेशन, वन अथलीट | निष्पक्ष अथलीट व्यवस्थापन",
    metaDescription: "निष्पक्षता, प्रवेश आणि समावेशकतेसह अथलीट व्यवस्थापनाला नवे रूप देणे। अथलीट, प्रशिक्षक आणि प्रायोजकांसाठी डिझाइन केलेल्या प्लॅटफॉर्मशी जुडा आणि वाढा।",
    hero: {
      title: "आपली क्षमता उजागर करा।",
      subtitle: "प्रत्येक अथलीटसाठी एक प्लॅटफॉर्म।",
      description: "\"वन नेशन, वन अथलीट\" निष्पक्ष, समावेशी आणि शक्तिशाली साधने प्रदान करून अथलीट व्यवस्थापनामध्ये क्रांती घडवून आणत आहे।",
      joinButton: "आताच सामील व्हा",
      loginButton: "सदस्य लॉगिन",
    },
    features: {
      sectionTitle: "अथलीट व्यवस्थापनाचे भविष्य",
      sectionSubtitle: "यशस्वी होण्यासाठी आपल्याला जे काही हवे आहे, सर्व एकाच ठिकाणी।",
      personalizedTraining: {
        title: "वैयक्तिक प्रशिक्षण",
        description: "आपल्या उद्दिष्टे आणि खेळानुकूल AI-चालित कसरत योजना आणि प्रशिक्षण व्हिडिओंची विस्तृत लायब्ररी।",
      },
      coachSponsorDiscovery: {
        title: "प्रशिक्षक आणि प्रायोजक शोध",
        description: "वैयक्तिक मार्गदर्शनासाठी उच्च दर्जाच्या प्रशिक्षकांशी जुडा आणि आपल्या प्रवासाला समर्थन देण्यासाठी प्रायोजक शोधा।",
      },
      injuryPrevention: {
        title: "दुखापत प्रतिबंध आणि पुनर्प्राप्ती",
        description: "तज्ञ सल्ला, पुनर्प्राप्ती टिप्स मिळवा आणि उत्तम स्थितीत राहण्यासाठी क्रीडा डॉक्टरांशी जुडा।",
        linkText: "पुनर्प्राप्ती केंद्र पहा",
      },
      fairInclusive: {
        title: "निष्पक्ष आणि समावेशी",
        description: "प्रत्येक अथलीटला आपली प्रतिभा दर्शविण्यासाठी आणि आपली स्वप्ने साकार करण्यासाठी समान संधी।",
      },
    },
  },
  dashboard: {
    pageTitle: "डॅशबोर्ड",
    pageDescription: "कामगिरी ट्रॅकिंग आणि प्रशिक्षण साधनांसह तुमचे वैयक्तिक अथलीट डॅशबोर्ड।",
    welcome: "स्वागत आहे, {displayName}",
    subtitle: "येथे तुमची कामगिरी आणि प्रशिक्षणाचे अवलोकन आहे।",
    editProfile: "प्रोफाइल संपादित करा",
    editProfileTitle: "प्रोफाइल संपादित करा",
    editProfileDescription: "तुमची अथलीट प्रोफाइल माहिती आणि प्राथमिकता अपडेट करा।",
    quickAccess: "जलद प्रवेश",
    trainingVideos: "प्रशिक्षण व्हिडिओ",
    myCoach: "माझे प्रशिक्षक",
    myStats: "माझे आकडे",
    shareCard: "डिजिटल कार्ड सामायिक करा",
    shareDescription: "तुमची अथलीट प्रोफाइल प्रशिक्षक, प्रायोजक किंवा समुदायासह सामायिक करा",
    copyLink: "दुवा कॉपी करा",
    viewAndShare: "पहा आणि सामायिक करा",
    digitalAthleteCard: "डिजिटल अथलीट कार्ड",
    generateLinkPrompt: "तुमच्या अथलीट प्रोफाइलसाठी सामायिक करण्यायोग्य दुवा तयार करा",
    generateLink: "दुवा तयार करा",
  },
  coach: {
    pageTitle: "प्रशिक्षक डॅशबोर्ड",
    metaDescription: "तुमचे अथलीट व्यवस्थापित करा, प्रशिक्षण योजना तयार करा आणि प्रगती ट्रॅक करा।",
    welcome: "स्वागत आहे, {coachName}",
    subtitle: "अथलीट व्यवस्थापन आणि प्रशिक्षणासाठी तुमचे केंद्रीय केंद्र।",
    tabs: {
      findTalents: "प्रतिभा शोधा",
      myAthletes: "माझे अथलीट",
      trainingPlans: "प्रशिक्षण योजना",
      analytics: "विश्लेषणे",
    },
  },
  sponsor: {
    pageTitle: "प्रायोजक डॅशबोर्ड",
    metaDescription: "तुमची प्रोफाइल, प्रायोजकत्व विनंत्या, संभाषणे आणि उपकरणे व्यवस्थापित करा।",
  },
  admin: {
    pageTitle: "प्रशासक डॅशबोर्ड",
    metaDescription: "वापरकर्ते व्यवस्थापित करा, विश्लेषणे पहा आणि प्लॅटफॉर्म ऑपरेशन्सची देखरेख करा।",
    title: "प्रशासक डॅशबोर्ड",
    subtitle: "प्लॅटफॉर्म अवलोकन आणि व्यवस्थापन साधने।",
    tabs: {
      analytics: "विश्लेषणे",
      users: "वापरकर्ता व्यवस्थापन",
      doctors: "डॉक्टर",
      sponsorships: "प्रायोजकत्व",
      equipment: "उपकरणे",
    },
  },
  common: {
    submit: "सबमिट करा",
    cancel: "रद्द करा",
    loading: "लोड होत आहे...",
    error: "एक त्रुटी आली.",
  },
  auth: {
    error: {
      title: "प्रमाणीकरण त्रुटी",
    },
    loading: {
      title: "प्रमाणीकरण करत आहे",
    },
    accessDenied: {
      title: "प्रवेश नाकारला",
      message: "प्रवेश नाकारला. तुमच्या भूमिकेत ({role}) आवश्यक परवानग्या नाहीत.",
    },
    loginButton: {
      continueWithGoogle: "Google सह सुरू ठेवा",
    },
  },
};

const ml: TranslationTree = {
  app: {
    name: "വൺ നേഷൻ, വൺ അത്‌ലറ്റ്",
  },
  login: {
    pageTitle: "ലോഗിൻ",
    metaDescription: "നിങ്ങളുടെ വൺ നേഷൻ, വൺ അത്‌ലറ്റ് അക്കൗണ്ടിലേക്ക് ലോഗിൻ ചെയ്യുക.",
    title: "വീണ്ടും സ്വാഗതം",
    subtitle: "അക്കൗണ്ട് ഇല്ലേ?",
    signupLink: "സൈൻ അപ്പ് ചെയ്യുക",
    or: "അല്ലെങ്കിൽ",
  },
  register: {
    pageTitle: "സൈൻ അപ്പ്",
    metaDescription: "നിങ്ങളുടെ യാത്ര ആരംഭിക്കുന്നതിന് വൺ നേഷൻ, വൺ അത്‌ലറ്റിനൊപ്പം ഒരു അക്കൗണ്ട് സൃഷ്ടിക്കുക.",
    title: "ഒരു അക്കൗണ്ട് സൃഷ്ടിക്കുക",
    subtitle: "ഇതിനകം ഒരു അക്കൗണ്ട് ഉണ്ടോ?",
    loginLink: "ലോഗിൻ ചെയ്യുക",
    or: "അല്ലെങ്കിൽ",
  },
  home: {
    pageTitle: "വൺ നേഷൻ, വൺ അത്‌ലറ്റ് | നീതിയുക്ത അത്‌ലറ്റ് മാനേജ്മെന്റ്",
    metaDescription: "നീതി, പ്രവേശനം, ഉൾപ്പെടുത്തൽ എന്നിവയോടെ അത്‌ലറ്റ് മാനേജ്മെന്റിന് പുതിയ രൂപം നൽകുന്നു. അത്‌ലറ്റുകൾ, കോച്ചുകൾ, സ്പോൺസർമാർ എന്നിവർക്കായി രൂപകൽപ്പന ചെയ്ത പ്ലാറ്റ്‌ഫോമിൽ ചേരുകയും വളരുകയും ചെയ്യുക.",
    hero: {
      title: "നിങ്ങളുടെ കഴിവ് അനാവരണം ചെയ്യുക.",
      subtitle: "ഓരോ അത്‌ലറ്റിനുമായി ഒരു പ്ലാറ്റ്‌ഫോം.",
      description: "\"വൺ നേഷൻ, വൺ അത്‌ലറ്റ്\" നീതിയുക്തവും ഉൾപ്പെടുത്തുന്നതും ശക്തവുമായ ഉപകരണങ്ങൾ നൽകി അത്‌ലറ്റ് മാനേജ്മെന്റിൽ വിപ്ലവം സൃഷ്ടിക്കുന്നു.",
      joinButton: "ഇപ്പോൾ ചേരുക",
      loginButton: "അംഗ ലോഗിൻ",
    },
    features: {
      sectionTitle: "അത്‌ലറ്റ് മാനേജ്മെന്റിന്റെ ഭാവി",
      sectionSubtitle: "വിജയിക്കാൻ നിങ്ങൾക്കാവശ്യമായതെല്ലാം, എല്ലാം ഒരിടത്ത്.",
      personalizedTraining: {
        title: "വ്യക്തിഗതമാക്കിയ പരിശീലനം",
        description: "നിങ്ങളുടെ ലക്ഷ്യങ്ങൾക്കും കായികരംഗത്തിനും അനുയോജ്യമായ AI-നയിക്കുന്ന വ്യായാമ പദ്ധതികളും പരിശീലന വിഡിയോകളുടെ വിശാല ലൈബ്രറിയും.",
      },
      coachSponsorDiscovery: {
        title: "കോച്ച് & സ്പോൺസർ കണ്ടെത്തൽ",
        description: "വ്യക്തിഗത മാർഗനിർദേശത്തിനായി ഉയർന്ന നിലവാരമുള്ള കോച്ചുകളുമായി ബന്ധപ്പെടുകയും നിങ്ങളുടെ യാത്രയെ പിന്തുണയ്ക്കുന്നതിന് സ്പോൺസർമാരെ കണ്ടെത്തുകയും ചെയ്യുക.",
      },
      injuryPrevention: {
        title: "പരിക്ക് പ്രതിരോധവും വീണ്ടെടുക്കലും",
        description: "വിദഗ്ധ ഉപദേശം നേടുക, വീണ്ടെടുക്കൽ നുറുങ്ങുകൾ, മികച്ച അവസ്ഥയിൽ തുടരാൻ കായിക ഡോക്ടർമാരുമായി ബന്ധപ്പെടുക.",
        linkText: "വീണ്ടെടുക്കൽ കേന്ദ്രം കാണുക",
      },
      fairInclusive: {
        title: "നീതിയുക്തവും ഉൾപ്പെടുത്തുന്നതും",
        description: "ഓരോ അത്‌ലറ്റിനും അവരുടെ കഴിവ് പ്രകടിപ്പിക്കാനും സ്വപ്നങ്ങൾ സാക്ഷാത്കരിക്കാനുമുള്ള തുല്യ അവസരം.",
      },
    },
  },
  dashboard: {
    pageTitle: "ഡാഷ്‌ബോർഡ്",
    pageDescription: "പ്രകടന ട്രാക്കിംഗും പരിശീലന ഉപകരണങ്ങളുമുള്ള നിങ്ങളുടെ വ്യക്തിഗത അത്‌ലറ്റ് ഡാഷ്‌ബോർഡ്.",
    welcome: "സ്വാഗതം, {displayName}",
    subtitle: "ഇതാ നിങ്ങളുടെ പ്രകടനത്തിന്റെയും പരിശീലനത്തിന്റെയും അവലോകനം.",
    editProfile: "പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക",
    editProfileTitle: "പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക",
    editProfileDescription: "നിങ്ങളുടെ അത്‌ലറ്റ് പ്രൊഫൈൽ വിവരങ്ങളും മുൻഗണനകളും അപ്‌ഡേറ്റ് ചെയ്യുക.",
    quickAccess: "വേഗത്തിലുള്ള പ്രവേശനം",
    trainingVideos: "പരിശീലന വിഡിയോകൾ",
    myCoach: "എന്റെ കോച്ച്",
    myStats: "എന്റെ സ്ഥിതിവിവരങ്ങൾ",
    shareCard: "ഡിജിറ്റൽ കാർഡ് പങ്കിടുക",
    shareDescription: "നിങ്ങളുടെ അത്‌ലറ്റ് പ്രൊഫൈൽ കോച്ചുകൾ, സ്പോൺസർമാർ അല്ലെങ്കിൽ സമൂഹത്തോടൊപ്പം പങ്കിടുക",
    copyLink: "ലിങ്ക് പകർത്തുക",
    viewAndShare: "കാണുക & പങ്കിടുക",
    digitalAthleteCard: "ഡിജിറ്റൽ അത്‌ലറ്റ് കാർഡ്",
    generateLinkPrompt: "നിങ്ങളുടെ അത്‌ലറ്റ് പ്രൊഫൈലിനായി പങ്കിടാവുന്ന ലിങ്ക് സൃഷ്ടിക്കുക",
    generateLink: "ലിങ്ക് സൃഷ്ടിക്കുക",
  },
  coach: {
    pageTitle: "കോച്ച് ഡാഷ്‌ബോർഡ്",
    metaDescription: "നിങ്ങളുടെ അത്‌ലറ്റുകളെ കൈകാര്യം ചെയ്യുക, പരിശീലന പദ്ധതികൾ സൃഷ്ടിക്കുക, പുരോഗതി ട്രാക്ക് ചെയ്യുക.",
    welcome: "സ്വാഗതം, {coachName}",
    subtitle: "അത്‌ലറ്റ് മാനേജ്മെന്റിനും പരിശീലനത്തിനുമുള്ള നിങ്ങളുടെ കേന്ദ്ര കേന്ദ്രം.",
    tabs: {
      findTalents: "പ്രതിഭകളെ കണ്ടെത്തുക",
      myAthletes: "എന്റെ അത്‌ലറ്റുകൾ",
      trainingPlans: "പരിശീലന പദ്ധതികൾ",
      analytics: "അനലിറ്റിക്സ്",
    },
  },
  sponsor: {
    pageTitle: "സ്പോൺസർ ഡാഷ്‌ബോർഡ്",
    metaDescription: "നിങ്ങളുടെ പ്രൊഫൈൽ, സ്പോൺസർഷിപ്പ് അഭ്യർത്ഥനകൾ, സംഭാഷണങ്ങൾ, ഉപകരണങ്ങൾ എന്നിവ കൈകാര്യം ചെയ്യുക.",
  },
  admin: {
    pageTitle: "അഡ്മിൻ ഡാഷ്‌ബോർഡ്",
    metaDescription: "ഉപയോക്താക്കളെ കൈകാര്യം ചെയ്യുക, അനലിറ്റിക്സ് കാണുക, പ്ലാറ്റ്‌ഫോം പ്രവർത്തനങ്ങൾ മേൽനോട്ടം വഹിക്കുക.",
    title: "അഡ്മിൻ ഡാഷ്‌ബോർഡ്",
    subtitle: "പ്ലാറ്റ്‌ഫോം അവലോകനവും മാനേജ്മെന്റ് ടൂളുകളും.",
    tabs: {
      analytics: "അനലിറ്റിക്സ്",
      users: "ഉപയോക്തൃ മാനേജ്മെന്റ്",
      doctors: "ഡോക്ടർമാർ",
      sponsorships: "സ്പോൺസർഷിപ്പുകൾ",
      equipment: "ഉപകരണങ്ങൾ",
    },
  },
  common: {
    submit: "സമർപ്പിക്കുക",
    cancel: "റദ്ദാക്കുക",
    loading: "ലോഡ് ചെയ്യുന്നു...",
    error: "ഒരു പിശക് സംഭവിച്ചു.",
  },
  auth: {
    error: {
      title: "പ്രാമാണീകരണ പിശക്",
    },
    loading: {
      title: "പ്രാമാണീകരിക്കുന്നു",
    },
    accessDenied: {
      title: "പ്രവേശനം നിഷേധിച്ചു",
      message: "പ്രവേശനം നിഷേധിച്ചു. നിങ്ങളുടെ റോളിന് ({role}) ആവശ്യമായ അനുമതികൾ ഇല്ല.",
    },
    loginButton: {
      continueWithGoogle: "Google ഉപയോഗിച്ച് തുടരുക",
    },
  },
};

const ta: TranslationTree = {
  app: {
    name: "ஒரு நாடு, ஒரு விளையாட்டு வீரர்",
  },
  login: {
    pageTitle: "உள்நுழைவு",
    metaDescription: "உங்கள் ஒரு நாடு, ஒரு விளையாட்டு வீரர் கணக்கில் உள்நுழையுங்கள்.",
    title: "மீண்டும் வருக",
    subtitle: "கணக்கு இல்லையா?",
    signupLink: "பதிவு செய்யவும்",
    or: "அல்லது",
  },
  register: {
    pageTitle: "பதிவு செய்யவும்",
    metaDescription: "உங்கள் பயணத்தைத் தொடங்க ஒரு நாடு, ஒரு விளையாட்டு வீரருடன் கணக்கு உருவாக்கவும்.",
    title: "ஒரு கணக்கை உருவாக்கவும்",
    subtitle: "ஏற்கனவே கணக்கு உள்ளதா?",
    loginLink: "உள்நுழையவும்",
    or: "அல்லது",
  },
  home: {
    pageTitle: "ஒரு நாடு, ஒரு விளையாட்டு வீரர் | நியாயமான விளையாட்டு வீரர் மேலாண்மை",
    metaDescription: "நியாயம், அணுகல் மற்றும் உள்ளடக்கத்துடன் விளையாட்டு வீரர் மேலாண்மைக்கு புதிய வடிவம் கொடுப்பது. விளையாட்டு வீரர்கள், பயிற்சியாளர்கள் மற்றும் ஸ்பான்சர்களுக்காக வடிவமைக்கப்பட்ட தளத்தில் சேர்ந்து வளருங்கள்.",
    hero: {
      title: "உங்கள் திறமையை வெளிப்படுத்துங்கள்.",
      subtitle: "ஒவ்வொரு விளையாட்டு வீரருக்கும் ஒரு தளம்.",
      description: "\"ஒரு நாடு, ஒரு விளையாட்டு வீரர்\" நியாயமான, உள்ளடக்கிய மற்றும் சக்திவாய்ந்த கருவிகளை வழங்குவதன் மூலம் விளையாட்டு வீரர் மேலாண்மையில் புரட்சியை ஏற்படுத்துகிறது.",
      joinButton: "இப்போதே சேருங்கள்",
      loginButton: "உறுப்பினர் உள்நுழைவு",
    },
    features: {
      sectionTitle: "விளையாட்டு வீரர் மேலாண்மையின் எதிர்காலம்",
      sectionSubtitle: "வெற்றிபெற நீங்கள் தேவையான அனைத்தும், அனைத்தும் ஒரே இடத்தில்.",
      personalizedTraining: {
        title: "தனிப்பயனாக்கப்பட்ட பயிற்சி",
        description: "உங்கள் இலக்குகள் மற்றும் விளையாட்டுக்கு ஏற்ற AI-இயக்கப்படும் உடற்பயிற்சி திட்டங்கள் மற்றும் பயிற்சி வீடியோக்களின் விரிவான நூலகம்.",
      },
      coachSponsorDiscovery: {
        title: "பயிற்சியாளர் & ஸ்பான்சர் கண்டுபிடிப்பு",
        description: "தனிப்பயன் வழிகாட்டுதலுக்காக உயர்தர பயிற்சியாளர்களுடன் இணைந்து உங்கள் பயணத்தை ஆதரிக்க ஸ்பான்சர்களைக் கண்டறியுங்கள்.",
      },
      injuryPrevention: {
        title: "காயம் தடுப்பு & மீட்பு",
        description: "நிபுணர் ஆலோசனை பெறுங்கள், மீட்பு குறிப்புகள் மற்றும் சிறந்த நிலையில் இருக்க விளையாட்டு மருத்துவர்களுடன் இணையுங்கள்.",
        linkText: "மீட்பு மையத்தைப் பாருங்கள்",
      },
      fairInclusive: {
        title: "நியாயமான & உள்ளடக்கிய",
        description: "ஒவ்வொரு விளையாட்டு வீரருக்கும் தங்கள் திறமையை வெளிப்படுத்தவும் கனவுகளை நிறைவேற்றவும் சமமான வாய்ப்பு.",
      },
    },
  },
  dashboard: {
    pageTitle: "டாஷ்போர்ட்",
    pageDescription: "செயல்திறன் கண்காணிப்பு மற்றும் பயிற்சி கருவிகளுடன் உங்கள் தனிப்பட்ட விளையாட்டு வீரர் டாஷ்போர்ட்.",
    welcome: "வாருங்கள், {displayName}",
    subtitle: "இதோ உங்கள் செயல்திறன் மற்றும் பயிற்சியின் கண்ணோட்டம்.",
    editProfile: "சுயவிவரம் திருத்த",
    editProfileTitle: "சுயவிவரம் திருத்த",
    editProfileDescription: "உங்கள் விளையாட்டு வீரர் சுயவிவர தகவல் மற்றும் விருப்பத்தேர்வுகளை புதுப்பிக்கவும்.",
    quickAccess: "விரைவு அணுகல்",
    trainingVideos: "பயிற்சி வீடியோக்கள்",
    myCoach: "எனது பயிற்சியாளர்",
    myStats: "எனது புள்ளிவிவரங்கள்",
    shareCard: "டிஜிட்டல் கார்டு பகிரவும்",
    shareDescription: "உங்கள் விளையாட்டு வீரர் சுயவிவரத்தை பயிற்சியாளர்கள், ஸ்பான்சர்கள் அல்லது சமூகத்துடன் பகிரவும்",
    copyLink: "இணைப்பை நகலெடுக்கவும்",
    viewAndShare: "பார்வையிட்டு பகிரவும்",
    digitalAthleteCard: "டிஜிட்டல் விளையாட்டு வீரர் அட்டை",
    generateLinkPrompt: "உங்கள் விளையாட்டு வீரர் சுயவிவரத்திற்கான பகிரக்கூடிய இணைப்பை உருவாக்கவும்",
    generateLink: "இணைப்பை உருவாக்கவும்",
  },
  coach: {
    pageTitle: "பயிற்சியாளர் டாஷ்போர்ட்",
    metaDescription: "உங்கள் விளையாட்டு வீரர்களை நிர்வகிக்கவும், பயிற்சி திட்டங்களை உருவாக்கவும், முன்னேற்றத்தை கண்காணிக்கவும்.",
    welcome: "வாருங்கள், {coachName}",
    subtitle: "விளையாட்டு வீரர் மேலாண்மை மற்றும் பயிற்சிக்கான உங்கள் மைய மையம்.",
    tabs: {
      findTalents: "திறமைகளை கண்டறியவும்",
      myAthletes: "எனது விளையாட்டு வீரர்கள்",
      trainingPlans: "பயிற்சி திட்டங்கள்",
      analytics: "பகுப்பாய்வு",
    },
  },
  sponsor: {
    pageTitle: "ஸ்பான்சர் டாஷ்போர்ட்",
    metaDescription: "உங்கள் சுயவிவரம், ஸ்பான்சர்ஷிப் கோரிக்கைகள், உரையாடல்கள் மற்றும் உபகரணங்களை நிர்வகிக்கவும்.",
  },
  admin: {
    pageTitle: "நிர்வாக டாஷ்போர்ட்",
    metaDescription: "பயனர்களை நிர்வகிக்கவும், பகுப்பாய்வுகளைப் பார்க்கவும், தளத்தின் செயல்பாடுகளை கண்காணிக்கவும்.",
    title: "நிர்வாக டாஷ்போர்ட்",
    subtitle: "தள கண்ணோட்டம் மற்றும் மேலாண்மை கருவிகள்.",
    tabs: {
      analytics: "பகுப்பாய்வு",
      users: "பயனர் மேலாண்மை",
      doctors: "மருத்துவர்கள்",
      sponsorships: "ஸ்பான்சர்ஷிப்கள்",
      equipment: "உபகரணங்கள்",
    },
  },
  common: {
    submit: "சமர்ப்பிக்கவும்",
    cancel: "ரத்துசெய்யவும்",
    loading: "ஏற்றுகிறது...",
    error: "ஒரு பிழை ஏற்பட்டது.",
  },
  auth: {
    error: {
      title: "அங்கீகார பிழை",
    },
    loading: {
      title: "அங்கீகரிக்கப்படுகிறது",
    },
    accessDenied: {
      title: "அணுகல் மறுக்கப்பட்டது",
      message: "அணுகல் மறுக்கப்பட்டது. உங்கள் பங்கிற்கு ({role}) தேவையான அனுமதிகள் இல்லை.",
    },
    loginButton: {
      continueWithGoogle: "Google உடன் தொடரவும்",
    },
  },
};

const te: TranslationTree = {
  app: {
    name: "ఒక దేశం, ఒక అథ్లెట్",
  },
  login: {
    pageTitle: "లాగిన్",
    metaDescription: "మీ ఒక దేశం, ఒక అథ్లెట్ ఖాతాలోకి లాగిన్ చేయండి.",
    title: "తిరిగి స్వాగతం",
    subtitle: "ఖాతా లేదా?",
    signupLink: "సైన్ అప్ చేయండి",
    or: "లేదా",
  },
  register: {
    pageTitle: "సైన్ అప్",
    metaDescription: "మీ ప్రయాణాన్ని ప్రారంభించడానికి ఒక దేశం, ఒక అథ్లెట్‌తో ఖాతా సృష్టించండి.",
    title: "ఖాతా సృష్టించండి",
    subtitle: "ఇప్పటికే ఖాతా ఉందా?",
    loginLink: "లాగిన్ చేయండి",
    or: "లేదా",
  },
  home: {
    pageTitle: "ఒక దేశం, ఒక అథ్లెట్ | న్యాయమైన అథ్లెట్ నిర్వహణ",
    metaDescription: "న్యాయం, ప్రవేశం మరియు చేరికతో అథ్లెట్ నిర్వహణకు కొత్త రూపం ఇవ్వడం. అథ్లెట్లు, కోచ్‌లు మరియు స్పాన్సర్‌ల కోసం రూపొందించిన ప్లాట్‌ఫార్మ్‌లో చేరండి మరియు ఎదుగుతుంది.",
    hero: {
      title: "మీ సామర్థ్యాన్ని వెలికితీయండి.",
      subtitle: "ప్రతి అథ్లెట్ కోసం ఒక ప్లాట్‌ఫార్మ్.",
      description: "\"ఒక దేశం, ఒక అథ్లెట్\" న్యాయమైన, చేరిక మరియు శక్తివంతమైన సాధనాలను అందించడం ద్వారా అథ్లెట్ నిర్వహణలో విప్లవం తీసుకురావడం.",
      joinButton: "ఇప్పుడే చేరండి",
      loginButton: "సభ్య లాగిన్",
    },
    features: {
      sectionTitle: "అథ్లెట్ నిర్వహణ భవిష్యత్తు",
      sectionSubtitle: "విజయం సాధించడానికి మీకు అవసరమైనవన్నీ, అన్నీ ఒకే చోట.",
      personalizedTraining: {
        title: "వ్యక్తిగతీకరించిన శిక్షణ",
        description: "మీ లక్ష్యాలు మరియు క్రీడకు అనుగుణంగా AI-నడిచే వర్కౌట్ ప్లాన్‌లు మరియు శిక్షణ వీడియోల విస్తృత లైబ్రరీ.",
      },
      coachSponsorDiscovery: {
        title: "కోచ్ & స్పాన్సర్ కనుగొనడం",
        description: "వ్యక్తిగత మార్గదర్శకత్వం కోసం అగ్రశ్రేణి కోచ్‌లతో కలుసుకోండి మరియు మీ ప్రయాణానికి మద్దతు ఇవ్వడానికి స్పాన్సర్‌లను కనుగొనండి.",
      },
      injuryPrevention: {
        title: "గాయం నివారణ & రికవరీ",
        description: "నిపుణుల సలహా పొందండి, రికవరీ చిట్కాలు మరియు అత్యుత్తమ పరిస్థితిలో ఉండటానికి స్పోర్ట్స్ డాక్టర్లతో కలుసుకోండి.",
        linkText: "రికవరీ సెంటర్ చూడండి",
      },
      fairInclusive: {
        title: "న్యాయమైన & చేరిక",
        description: "ప్రతి అథ్లెట్‌కు వారి ప్రతిభను ప్రదర్శించడానికి మరియు వారి కలలను సాకారం చేసుకోవడానికి సమాన అవకాశం.",
      },
    },
  },
  dashboard: {
    pageTitle: "డ్యాష్‌బోర్డ్",
    pageDescription: "పనితీరు ట్రాకింగ్ మరియు శిక్షణ సాధనాలతో మీ వ్యక్తిగత అథ్లెట్ డ్యాష్‌బోర్డ్.",
    welcome: "స్వాగతం, {displayName}",
    subtitle: "ఇదిగో మీ పనితీరు మరియు శిక్షణ సమీక్ష.",
    editProfile: "ప్రొఫైల్ సవరించండి",
    editProfileTitle: "ప్రొఫైల్ సవరించండి",
    editProfileDescription: "మీ అథ్లెట్ ప్రొఫైల్ సమాచారం మరియు ప్రాధాన్యతలను అప్‌డేట్ చేయండి.",
    quickAccess: "త్వరిత ప్రవేశం",
    trainingVideos: "శిక్షణ వీడియోలు",
    myCoach: "నా కోచ్",
    myStats: "నా గణాంకాలు",
    shareCard: "డిజిటల్ కార్డ్ భాగస్వామ్యం చేయండి",
    shareDescription: "మీ అథ్లెట్ ప్రొఫైల్‌ను కోచ్‌లు, స్పాన్సర్లు లేదా కమ్యూనిటీతో భాగస్వామ్యం చేయండి",
    copyLink: "లింక్ కాపీ చేయండి",
    viewAndShare: "చూడండి & భాగస్వామ్యం చేయండి",
    digitalAthleteCard: "డిజిటల్ అథ్లెట్ కార్డ్",
    generateLinkPrompt: "మీ అథ్లెట్ ప్రొఫైల్ కోసం భాగస్వామ్య లింక్‌ను రూపొందించండి",
    generateLink: "లింక్ రూపొందించండి",
  },
  coach: {
    pageTitle: "కోచ్ డ్యాష్‌బోర్డ్",
    metaDescription: "మీ అథ్లెట్లను నిర్వహించండి, శిక్షణ ప్రణాళికలను సృష్టించండి మరియు పురోగతిని ట్రాక్ చేయండి.",
    welcome: "స్వాగతం, {coachName}",
    subtitle: "అథ్లెట్ నిర్వహణ మరియు శిక్షణ కోసం మీ కేంద్ర కేంద్రం.",
    tabs: {
      findTalents: "ప్రతిభలను కనుగొనండి",
      myAthletes: "నా అథ్లెట్లు",
      trainingPlans: "శిక్షణ ప్రణాళికలు",
      analytics: "విశ్లేషణలు",
    },
  },
  sponsor: {
    pageTitle: "స్పాన్సర్ డ్యాష్‌బోర్డ్",
    metaDescription: "మీ ప్రొఫైల్, స్పాన్సర్‌షిప్ అభ్యర్థనలు, సంభాషణలు మరియు పరికరాలను నిర్వహించండి.",
  },
  admin: {
    pageTitle: "అడ్మిన్ డ్యాష్‌బోర్డ్",
    metaDescription: "వినియోగదారులను నిర్వహించండి, విశ్లేషణలను చూడండి మరియు ప్లాట్‌ఫారమ్ కార్యకలాపాలను పర్యవేక్షించండి.",
    title: "అడ్మిన్ డ్యాష్‌బోర్డ్",
    subtitle: "ప్లాట్‌ఫారమ్ సమీక్ష మరియు నిర్వహణ సాధనాలు.",
    tabs: {
      analytics: "విశ్లేషణలు",
      users: "వినియోగదారు నిర్వహణ",
      doctors: "వైద్యులు",
      sponsorships: "స్పాన్సర్‌షిప్స్",
      equipment: "పరికరాలు",
    },
  },
  common: {
    submit: "సమర్పించండి",
    cancel: "రద్దు చేయండి",
    loading: "లోడ్ అవుతోంది...",
    error: "లోపం సంభవించింది.",
  },
  auth: {
    error: {
      title: "ప్రమాణీకరణ లోపం",
    },
    loading: {
      title: "ప్రమాణీకరిస్తున్నాం",
    },
    accessDenied: {
      title: "యాక్సెస్ నిరాకరించబడింది",
      message: "యాక్సెస్ నిరాకరించబడింది. మీ పాత్రకు ({role}) అవసరమైన అనుమతులు లేవు.",
    },
    loginButton: {
      continueWithGoogle: "Google తో కొనసాగించండి",
    },
  },
};

const gu: TranslationTree = {
  app: {
    name: "એક રાષ્ટ્ર, એક રમતવીર",
  },
  login: {
    pageTitle: "લોગિન",
    metaDescription: "તમારા એક રાષ્ટ્ર, એક રમતવીર એકાઉન્ટમાં લોગિન કરો.",
    title: "પાછા સ્વાગત છે",
    subtitle: "એકાઉન્ટ નથી?",
    signupLink: "સાઇન અપ કરો",
    or: "અથવા",
  },
  register: {
    pageTitle: "સાઇન અપ",
    metaDescription: "તમારી યાત્રા શરૂ કરવા માટે એક રાષ્ટ્ર, એક રમતવીર સાથે એકાઉન્ટ બનાવો.",
    title: "એકાઉન્ટ બનાવો",
    subtitle: "પહેલેથી જ એકાઉન્ટ છે?",
    loginLink: "લોગિન કરો",
    or: "અથવા",
  },
  home: {
    pageTitle: "એક રાષ્ટ્ર, એક રમતવીર | ન્યાયી રમતવીર વ્યવસ્થાપન",
    metaDescription: "ન્યાય, પ્રવેશ અને સમાવેશીતા સાથે રમતવીર વ્યવસ્થાપનને નવું સ્વરૂપ આપવું. રમતવીરો, કોચ અને પ્રાયોજકો માટે ડિઝાઇન કરેલા પ્લેટફોર્મમાં જોડાઓ અને વધો.",
    hero: {
      title: "તમારી ક્ષમતા બહાર લાવો.",
      subtitle: "દરેક રમતવીર માટે એક પ્લેટફોર્મ.",
      description: "\"એક રાષ્ટ્ર, એક રમતવીર\" ન્યાયી, સમાવેશી અને શક્તિશાળી સાધનો પ્રદાન કરીને રમતવીર વ્યવસ્થાપનમાં ક્રાંતિ લાવી રહ્યું છે.",
      joinButton: "હમણાં જોડાઓ",
      loginButton: "સભ્ય લોગિન",
    },
    features: {
      sectionTitle: "રમતવીર વ્યવસ્થાપનનું ભવિષ્ય",
      sectionSubtitle: "સફળ થવા માટે તમને જે કંઈ જોઈએ છે, બધું એક જ જગ્યાએ.",
      personalizedTraining: {
        title: "વ્યક્તિગત તાલીમ",
        description: "તમારા લક્ષ્યો અને રમત અનુકૂળ AI-સંચાલિત કસરત યોજનાઓ અને તાલીમ વિડિયોની વિશાળ લાઇબ્રેરી.",
      },
      coachSponsorDiscovery: {
        title: "કોચ અને પ્રાયોજક શોધ",
        description: "વ્યક્તિગત માર્ગદર્શન માટે ઉચ્ચ દરજ્જાના કોચો સાથે જોડાઓ અને તમારી યાત્રાને સમર્થન આપવા માટે પ્રાયોજકો શોધો.",
      },
      injuryPrevention: {
        title: "ઈજા નિવારણ અને પુનઃપ્રાપ્તિ",
        description: "નિષ્ણાત સલાહ મેળવો, પુનઃપ્રાપ્તિ ટિપ્સ અને શ્રેષ્ઠ સ્થિતિમાં રહેવા માટે રમત ડોકટરો સાથે જોડાઓ.",
        linkText: "પુનઃપ્રાપ્તિ કેન્દ્ર જુઓ",
      },
      fairInclusive: {
        title: "ન્યાયી અને સમાવેશી",
        description: "દરેક રમતવીરને તેમની પ્રતિભા બતાવવા અને તેમના સપનાઓ પૂર્ણ કરવા માટે સમાન તક.",
      },
    },
  },
  dashboard: {
    pageTitle: "ડેશબોર્ડ",
    pageDescription: "પ્રદર્શન ટ્રેકિંગ અને પ્રશિક્ષણ સાધનો સાથે તમારું વ્યક્તિગત રમતવીર ડેશબોર્ડ.",
    welcome: "સ્વાગત છે, {displayName}",
    subtitle: "અહીં તમારા પ્રદર્શન અને પ્રશિક્ષણનું વિહંગાવલોકન છે.",
    editProfile: "પ્રોફાઇલ સંપાદિત કરો",
    editProfileTitle: "પ્રોફાઇલ સંપાદિત કરો",
    editProfileDescription: "તમારી રમતવીર પ્રોફાઇલ માહિતી અને પસંદગીઓ અપડેટ કરો.",
    quickAccess: "ઝડપી પ્રવેશ",
    trainingVideos: "પ્રશિક્ષણ વિડિયો",
    myCoach: "મારા કોચ",
    myStats: "મારા આંકડા",
    shareCard: "ડિજિટલ કાર્ડ શેર કરો",
    shareDescription: "તમારી રમતવીર પ્રોફાઇલ કોચ, પ્રાયોજકો અથવા સમુદાય સાથે શેર કરો",
    copyLink: "લિંક કોપી કરો",
    viewAndShare: "જુઓ અને શેર કરો",
    digitalAthleteCard: "ડિજિટલ રમતવીર કાર્ડ",
    generateLinkPrompt: "તમારી રમતવીર પ્રોફાઇલ માટે શેર કરી શકાય તેવી લિંક બનાવો",
    generateLink: "લિંક બનાવો",
  },
  coach: {
    pageTitle: "કોચ ડેશબોર્ડ",
    metaDescription: "તમારા રમતવીરોનું વ્યવસ્થાપન કરો, પ્રશિક્ષણ યોજનાઓ બનાવો અને પ્રગતિને ટ્રેક કરો.",
    welcome: "સ્વાગત છે, {coachName}",
    subtitle: "રમતવીર વ્યવસ્થાપન અને પ્રશિક્ષણ માટે તમારું મધ્યસ્થ કેન્દ્ર.",
    tabs: {
      findTalents: "પ્રતિભાઓ શોધો",
      myAthletes: "મારા રમતવીરો",
      trainingPlans: "પ્રશિક્ષણ યોજનાઓ",
      analytics: "વિશ્લેષણ",
    },
  },
  sponsor: {
    pageTitle: "પ્રાયોજક ડેશબોર્ડ",
    metaDescription: "તમારી પ્રોફાઇલ, પ્રાયોજકત્વ વિનંતીઓ, વાર્તાલાપ અને સાધનોનું વ્યવસ્થાપન કરો.",
  },
  admin: {
    pageTitle: "વહીવટી ડેશબોર્ડ",
    metaDescription: "વપરાશકર્તાઓનું વ્યવસ્થાપન કરો, વિશ્લેષણ જુઓ અને પ્લેટફોર્મની કામગીરીની દેખરેખ કરો.",
    title: "વહીવટી ડેશબોર્ડ",
    subtitle: "પ્લેટફોર્મ વિહંગાવલોકન અને વ્યવસ્થાપન સાધનો.",
    tabs: {
      analytics: "વિશ્લેષણ",
      users: "વપરાશકર્તા વ્યવસ્થાપન",
      doctors: "ડોકટરો",
      sponsorships: "પ્રાયોજકત્વ",
      equipment: "સાધનો",
    },
  },
  common: {
    submit: "સબમિટ કરો",
    cancel: "રદ કરો",
    loading: "લોડ થઈ રહ્યું છે...",
    error: "એક ભૂલ આવી.",
  },
  auth: {
    error: {
      title: "પ્રમાણીકરણ ભૂલ",
    },
    loading: {
      title: "પ્રમાણીકરણ કરી રહ્યાં છીએ",
    },
    accessDenied: {
      title: "પ્રવેશ નકારાયો",
      message: "પ્રવેશ નકારાયો. તમારી ભૂમિકા ({role}) માં જરૂરી પરવાનગીઓ નથી.",
    },
    loginButton: {
      continueWithGoogle: "Google સાથે ચાલુ રાખો",
    },
  },
};

// Helper to merge English fallbacks
const mergeWithEnglish = (
  specific: TranslationTree,
  english: TranslationTree,
): TranslationTree => {
  const result: TranslationTree = { ...english };
  for (const key in specific) {
    if (
      typeof specific[key] === "object" &&
      specific[key] !== null &&
      !Array.isArray(specific[key]) &&
      typeof english[key] === "object" &&
      english[key] !== null &&
      !Array.isArray(english[key])
    ) {
      result[key] = mergeWithEnglish(
        specific[key] as TranslationTree,
        english[key] as TranslationTree,
      );
    } else {
      result[key] = specific[key];
    }
  }
  return result;
};

const translationsByLang: Translations = {
  en,
  hi,
  mr,
  ml,
  ta,
  te,
  gu,
};

// This structure allows for easy access like `t('login.title')`
// and handles fallbacks within the `useTranslation` hook.
// We transform the structure for the hook's logic.
const transformedTranslations: Record<string, Record<Language, string>> = {};

function flattenTranslations(
  obj: TranslationTree,
  path: string[] = [],
  lang: Language,
) {
  Object.keys(obj).forEach((key) => {
    const newPath = path.concat(key);
    const value = obj[key];
    if (typeof value === "string") {
      const fullKey = newPath.join(".");
      if (!transformedTranslations[fullKey]) {
        transformedTranslations[fullKey] = {} as Record<Language, string>;
      }
      transformedTranslations[fullKey][lang] = value;
    } else if (typeof value === "object" && value !== null) {
      flattenTranslations(value as TranslationTree, newPath, lang);
    }
  });
}

(Object.keys(translationsByLang) as Language[]).forEach((lang) => {
  flattenTranslations(translationsByLang[lang], [], lang);
});

export const translations = transformedTranslations;