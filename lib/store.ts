import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface JTBDData {
  originalIdea: string;
  user: string;
  context: string;
  task: string;
  expectedResult: string;
  alternativeSolution: string;
  painPoint: string;
  restatement: string;
}

export interface PreMortemData {
  projectName: string;
  timeframe: string;
  failureScenario: string[];
  failureReasons: Array<{
    reason: string;
    type: 'requirement' | 'tech' | 'scenario' | 'habit';
    possibility: 'high' | 'medium' | 'low';
    severity: 'high' | 'medium' | 'low';
    priority: 'must' | 'should' | 'accept';
  }>;
  preventionMeasures: Array<{
    reason: string;
    measure: string;
    implementation: string;
  }>;
  coreFeatures: string[];
  safeguardFeatures: string[];
  notDoingFeatures: string[];
}

export interface MVPData {
  coreHypothesis: string;
  verificationCriteria: {
    userCount: number;
    timeframe: string;
    completionTask: string;
  };
  allFeatures: Array<{
    feature: string;
    canWorkWithout: boolean;
    verifiesHypothesis: boolean;
    neededFirstTime: boolean;
    priority: 'P0' | 'P1' | 'P2';
    reason: string;
  }>;
  p0Features: Array<{
    feature: string;
    reason: string;
  }>;
  notDoingList: {
    features: Array<{
      feature: string;
      reason: string;
      reconsiderWhen: string;
    }>;
    userGroups: Array<{
      group: string;
      reason: string;
    }>;
    metrics: Array<{
      metric: string;
      reason: string;
      alternativeFocus: string;
    }>;
  };
}

export interface StoryData {
  userStory: {
    userName: string;
    beginning: string;
    conflict: string;
    resolution: string;
    ending: string;
  };
  userPersona: {
    name: string;
    basicInfo: string;
    techLevel: string;
    oneLiner: string;
    typicalScenario: string;
    currentSolution: string;
    failureExperience: string;
    surfaceNeed: string;
    deepFear: string;
    deepDesire: string;
  };
  userJourney: {
    discovery: {
      howToKnow: string;
      firstReaction: string;
      keyChallenge: string;
    };
    firstUse: {
      firstAction: string;
      possibleConfusion: string;
      expectedFeeling: string;
    };
    coreFlow: {
      repeatedAction: string;
      smoothness: number;
      improvement: string;
    };
    longTerm: {
      whyContinue: string;
      whyRecommend: string;
    };
  };
  finalPrompt: string;
}

export interface FinalCheckData {
  projectName: string;
  user: {
    description: string;
    name: string;
    canContact: boolean;
  };
  painPoint: {
    surface: string;
    deep: string;
    hasEmotion: boolean;
    isHappening: boolean;
    willingToPay: boolean;
    frequency: number;
    severity: number;
    score: number;
  };
  differentiation: {
    existingSolution: string;
    myDifference: string;
    oneLiner: string;
  };
  userScore: 'green' | 'yellow' | 'red';
  painPointScore: 'green' | 'yellow' | 'red';
  differentiationScore: 'green' | 'yellow' | 'red';
  canStart: boolean;
}

export interface PRDData {
  projectName: string;
  oneLiner: string;
  targetUser: string;
  problemToSolve: string;
  coreFeatures: Array<{ feature: string; description: string }>;
  notDoingFeatures: Array<{ feature: string; reason: string }>;
  userFlow: Array<{ step: string; action: string; result: string }>;
  techConstraints: {
    techStack: string;
    dataStorage: string;
    language: string;
    otherLimits: string;
  };
  successCriteria: Array<{ criterion: string }>;
}

interface AppState {
  currentStep: number;
  jtbdData: JTBDData;
  preMortemData: PreMortemData;
  mvpData: MVPData;
  storyData: StoryData;
  finalCheckData: FinalCheckData;
  prdData: PRDData;
  
  // Actions
  setCurrentStep: (step: number) => void;
  updateJTBDData: (data: Partial<JTBDData>) => void;
  updatePreMortemData: (data: Partial<PreMortemData>) => void;
  updateMVPData: (data: Partial<MVPData>) => void;
  updateStoryData: (data: Partial<StoryData>) => void;
  updateFinalCheckData: (data: Partial<FinalCheckData>) => void;
  updatePRDData: (data: Partial<PRDData>) => void;
  resetStore: () => void;
}

const initialJTBDData: JTBDData = {
  originalIdea: '',
  user: '',
  context: '',
  task: '',
  expectedResult: '',
  alternativeSolution: '',
  painPoint: '',
  restatement: '',
};

const initialPreMortemData: PreMortemData = {
  projectName: '',
  timeframe: '3个月',
  failureScenario: [],
  failureReasons: [],
  preventionMeasures: [],
  coreFeatures: [],
  safeguardFeatures: [],
  notDoingFeatures: [],
};

const initialMVPData: MVPData = {
  coreHypothesis: '',
  verificationCriteria: {
    userCount: 0,
    timeframe: '',
    completionTask: '',
  },
  allFeatures: [],
  p0Features: [],
  notDoingList: {
    features: [],
    userGroups: [],
    metrics: [],
  },
};

const initialStoryData: StoryData = {
  userStory: {
    userName: '',
    beginning: '',
    conflict: '',
    resolution: '',
    ending: '',
  },
  userPersona: {
    name: '',
    basicInfo: '',
    techLevel: '',
    oneLiner: '',
    typicalScenario: '',
    currentSolution: '',
    failureExperience: '',
    surfaceNeed: '',
    deepFear: '',
    deepDesire: '',
  },
  userJourney: {
    discovery: {
      howToKnow: '',
      firstReaction: '',
      keyChallenge: '',
    },
    firstUse: {
      firstAction: '',
      possibleConfusion: '',
      expectedFeeling: '',
    },
    coreFlow: {
      repeatedAction: '',
      smoothness: 3,
      improvement: '',
    },
    longTerm: {
      whyContinue: '',
      whyRecommend: '',
    },
  },
  finalPrompt: '',
};

const initialFinalCheckData: FinalCheckData = {
  projectName: '',
  user: {
    description: '',
    name: '',
    canContact: false,
  },
  painPoint: {
    surface: '',
    deep: '',
    hasEmotion: false,
    isHappening: false,
    willingToPay: false,
    frequency: 0,
    severity: 0,
    score: 0,
  },
  differentiation: {
    existingSolution: '',
    myDifference: '',
    oneLiner: '',
  },
  userScore: 'red',
  painPointScore: 'red',
  differentiationScore: 'red',
  canStart: false,
};

const initialPRDData: PRDData = {
  projectName: '',
  oneLiner: '',
  targetUser: '',
  problemToSolve: '',
  coreFeatures: [],
  notDoingFeatures: [],
  userFlow: [],
  techConstraints: {
    techStack: '',
    dataStorage: '',
    language: '中文',
    otherLimits: '',
  },
  successCriteria: [],
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      currentStep: 1,
      jtbdData: initialJTBDData,
      preMortemData: initialPreMortemData,
      mvpData: initialMVPData,
      storyData: initialStoryData,
      finalCheckData: initialFinalCheckData,
      prdData: initialPRDData,
      
      setCurrentStep: (step) => set({ currentStep: step }),
      
      updateJTBDData: (data) =>
        set((state) => ({
          jtbdData: { ...state.jtbdData, ...data },
        })),
      
      updatePreMortemData: (data) =>
        set((state) => ({
          preMortemData: { ...state.preMortemData, ...data },
        })),
      
      updateMVPData: (data) =>
        set((state) => ({
          mvpData: { ...state.mvpData, ...data },
        })),
      
      updateStoryData: (data) =>
        set((state) => ({
          storyData: { ...state.storyData, ...data },
        })),
      
      updateFinalCheckData: (data) =>
        set((state) => ({
          finalCheckData: { ...state.finalCheckData, ...data },
        })),
      
      updatePRDData: (data) =>
        set((state) => ({
          prdData: { ...state.prdData, ...data },
        })),
      
      resetStore: () =>
        set({
          currentStep: 1,
          jtbdData: initialJTBDData,
          preMortemData: initialPreMortemData,
          mvpData: initialMVPData,
          storyData: initialStoryData,
          finalCheckData: initialFinalCheckData,
          prdData: initialPRDData,
        }),
    }),
    {
      name: 'idea-refinery-storage',
      storage: createJSONStorage(() => {
        if (typeof window !== 'undefined') {
          return localStorage;
        }
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
      skipHydration: false,
    }
  )
);

