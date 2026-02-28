import React, { createContext, useContext, useState, useMemo } from 'react';

export interface Asset {
  id: number;
  title: string;
  date: string;
  url: string;
  location?: string;
  type: 'photo' | 'message' | 'file';
  isFavorite?: boolean;
}

export interface TrashItem {
  id: string;
  name: string;
  type: 'photo' | 'message' | 'file';
  size?: string;
  dateDeleted: string;
  daysLeft: number;
  thumbnail?: string;
  details?: string;
}

interface MemoriesContextType {
  assets: Asset[];
  trashItems: TrashItem[];
  searchQuery: string;
  locationQuery: string;
  activeFilter: 'All' | 'Photos' | 'Messages' | 'Files';
  setSearchQuery: (query: string) => void;
  setLocationQuery: (query: string) => void;
  setActiveFilter: (filter: 'All' | 'Photos' | 'Messages' | 'Files') => void;
  deleteAssets: (ids: number[]) => void;
  restoreTrashItem: (id: string) => void;
  deleteTrashItemForever: (id: string) => void;
  toggleFavorite: (id: number) => void;
  bulkToggleFavorite: (ids: number[]) => void;
}

const MemoriesContext = createContext<MemoriesContextType | undefined>(undefined);

const initialAssets: Asset[] = [
  { id: 101, title: "Mountain_Sunset.jpg", date: "Yesterday, 4:20 PM", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQNAx_WHQwkJyTfNKTOK5z6eIcgkIY38anXO0bxk86d_R-uQEgsfKIKUEcCSoaGDWavvdA-8PD4-mbFPkapuag5bV11laSZ3d_vx6ZxcBWQ2a-j2I76RoEd_WtEm1FjZAhHQ6mDEAyTDXjwcFCBDa7PRiKf6tV13xjoUfYmdHal8VjJZvyKMPo-vBuTeNZ3nZJAanYJXOnqzjW3BN_A73qGljmgSslF2I11Qk1CBIqHWLVficEidqQiZXaK_jeA93FxLhqvzd-btTH", location: "Swiss Alps", type: 'photo' },
  { id: 102, title: "Ocean_Waves.png", date: "2 days ago", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAb2e_4P8phc6ZZ55ooT2HT5AYuf-a4SsPTX-eI2hZq2fSf0eiGkJgK609l2mHQlXNqJneFmUKBEW4yppROErkqKJ3e3KYJe2DdAXtL8vRGEKcXpizsB9w8j_paqoB5OgZtLX-DnDVNrv6bVn_Y9HppiSSRy36k87j68758A7sjnf6JYKFabuZZ3UWFm4xbRFhaNMFDNiidEndbUdqGXBD_43K6GxKu0TOS3Pwq8hmhVbuMXIKIrwVLLoGHHhS1SmmuCSzjvJ1hFfyT", location: "Malibu, CA", type: 'photo' },
  { id: 103, title: "City_Vibes.jpg", date: "3 days ago", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAh4MdvZiB8VruiDr5tb7Jyx7d9xao_fka0Yi_DWMUpsfO-GLQWu91ZJV3Ayr-ugOLoaZYM8HvnX4im7Mcm-2dRPZJc-jh-N9bWYImXxeMZMomyO9mWYwQ9I9Odpv9r6qgKlulgM4T5gKZzuHIjvAIF1GsPVa3GCNikiQAgCPrWyKaB9Wc01IkxiQvzPGiynk8IShRYQenfQeV5nrf4cmm_eswEUuKfgOgEBdx4QTpc8PbamYp2u7Z9cW7rWPcX8GKweELCiQRJD0Xh", location: "Tokyo, Japan", type: 'photo' },
  { id: 104, title: "Autumn_Forest.jpg", date: "Oct 24, 2023", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJco2nGGhYweKv7YrGKdwZEVd-z4fRBFXxh9qlma-dpX3ogWSQO3wjNH80s5ydiWwqkq1ZMVcxL5BCsqKbCya8G2acMObjCpqLyf_nHHK0zjUXcZ531sYlD4Zpw8eeUr41gLXPJOxJsleAVRvhkHYTviWxlXD1V3P2VL8BLYUdUFkXaJ89v2U676feQvasQRTmMp94t1osWbcJmKq_dn34IaVrLcewZP2r_59Bm97EmH8oyeEyafV4MZfwe8WQOGj2K9vo0Ay1uaXh", location: "Vermont, USA", type: 'photo' },
  { id: 105, title: "Morning_Routine.png", date: "Oct 22, 2023", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVVzNLL0rM40o8y6TnTA8qRzMpbulx5zatFFELMLRfVX5El4WyW2RorBo_gJl5aNPYv3ByyFyhxWEJl9H51pPrf0RFdTu3NXo0GG8uB8B4vr6CTMMxQiwnXgFfm8NMcdCaX91OO_03LJCAt5I5YGrYS4VklvaVJFYWohA4K-MYTwUSMr-kQvounjg_ositWZ6xow8eAiSob6AycI48U8rHYPZ_LOVIeOyAzj1xT6ucnHCewk5EBzzzvytXY8Li8aRVvm1CsmGgmLOB", location: "Home", type: 'photo' },
  { id: 106, title: "Galaxy_Exp.tiff", date: "Oct 20, 2023", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGeR_6lPjReADqiMcYdlmnmuzY4nu1J6hkk9pwzcyaqFwRkAMJcw0VJDesoRpN_Bp5O0UMhnf7HmrCNHPLFqhq3rvOi5yFJ-8ManGjPZeC-HBF8TDngZhQeS6BjdFqJBXlDelIlUc5HPXbW6lhkX7BqjoKjXAfLE1HDAVii3d3TmGuhrIlraI2Q_zqmWWpVGfju2AwkrqF11sHrznRk6i_PFR2f47_AL0ok4COUBUuyECiZnbiZ_5hf2ds4QEGy6fk56TAUCF2nkZZ", location: "Observatory", type: 'photo' },
  { id: 107, title: "Minimal_Study.jpg", date: "Oct 18, 2023", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSTJZd3kJyaFEiWTq2jJ84OSDOrhUQVBxSpID31_SVz13C5pJYWxC8Jc7kbkKvph-zxeEBfrjHF_kLh4uaW5adQOphZ9c79ZiDo4ToAMKKpqDUSRnVZWDCOEB-iLdtl621oMD35itSYokwVHoP8PrxvCe1Jg5-hCQ1pgddLLOFn8NovWzGa7DuvbqlXnz5zqSYoxjkJkL0NY80ADW-Sv0NcFklVfcdsiZKOZsBUDVB3dPD7td2oyn_ErF7likpsPu5sxvr8t1M5fR4", location: "Library", type: 'photo' },
  { id: 108, title: "Good_Boy.webp", date: "Oct 15, 2023", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBii6M9lQko1qzuYMKTjGJPKkqtTY_t-_A5genAC6vx2apHXvZIMdx2rqiCngkz3eeD7R8wtXScbxMStJAmauXeoqKCSF730aXgra3h_63xJr8RY12v1ldmWE2n1yuElbILiscwRWLcD-I7BHJluIss_oD-8h0F7lrvhSLHIE8o11wIXIPA1nLwEAlXWM2sBWSFMrwPftFUwnh2gF7ej5ZoYpBqU8PRCzgcShss15dViRsM2rXRW-F2HJgifdzXub76qA5ebB0zN-g", location: "Park", type: 'photo' },
  { id: 109, title: "Cyber_Street.jpg", date: "Oct 12, 2023", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCO0XMrmz-SB_SOqHS7o-rW8NvWFH9Pl29AdTd9wS4m3E3fmM4LVTBPM2GBIY_6HMfGKsqaCt1bZV4n3QYmADNrAXtKnRMPHqRfvNuWRtebN699O4ZyLxKlbaekvF68Gvz_HBB_iDwoW4xUjgKNxNix_fyxYMXqCeall1MLWgbO4splJasmKMYSYym5FISjkr54bECjYZR-W2Q4nc6ggKKRtUwNcIFI8c2PuSQrqcbS0wSLzVH_35przQigKM8mpIE8LwwITW9DAYDb", location: "Neo Seoul", type: 'photo' },
  { id: 110, title: "Macro_Flora.png", date: "Oct 10, 2023", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaRFMBhaa11LzVit7w189K-95uaQMFcVqyh8S2ldJvjxVebfiCtjaS2eAVfL71o3EhWfKgU5QrhT04hDmi9p5MM9Fe47R6rxWy2-twFdAh8teLjPgqDZG98t6DnRpiIEimr7GO476swQgEs-Gclqx9l39mJxVNJBufA35CJ_oRCWjf4j61vDCliX16FKkzOaURapeUwHn9oaDRvrRMkWifFCBx_MjVp19IaUOLqeNnLJKrbTrgGyZCvO6DDDqmkL1wwZ1v2ENW7Z9x", location: "Garden", type: 'photo' },
  { id: 111, title: "Old_School.jpg", date: "Oct 08, 2023", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgAFK4EFyB_8eV95fgiqns3VSBjzYeUfUcVO2I8jK-I8oNA-3fYWk95PCtmqD_uX9nGYlk3FnFjOznK12RI6b67jxOQ50sGuWZJLXAqohTFD1uJghipDY_xoXqjhaVh_p7kE0mRdh85ifT1jcCwYXO1Q0FuSSpth6BggmUiJnRfnr-MxMjInHDAj5Ao-xU32dFdgEJZWIo6AXFqGeDTRXgnwdmHX6wSvpfS6qxlOi1xC9PP8TKUy3ShSfIFl_O0eUOFmlGM2dfCZTe", location: "Vintage Shop", type: 'photo' },
];

const initialTrashItems: TrashItem[] = [
  { id: '1', name: 'beach_day_01.jpg', type: 'photo', dateDeleted: 'Oct 24', daysLeft: 12, thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC58p0lg7TV_b2hWlrJ7OtiNSruqL_aGi-zI4yJAoS9sjdYpk3y-31fLLbmhDuj6XbeGDdlxOgdE-MftOoE-sDH6xSrRIDNPEDPUswfpJ4Hir0S_l3C1o6H0jr2Jet-DO1VlRGSilThHcnC0tyTjM59TuXjY0OdNeNWFBg5FXfrSIdOSu40UgONVCkcyg0c4vewLTmvTyQF_fXAypxSXNvj5vVuIXmvHW5MmmbAjcgw52Vb2bHzThZp5eBCIngHHRVnmI4P9yRD3Z5K' },
  { id: '2', name: 'mountain_sunset.png', type: 'photo', dateDeleted: 'Oct 20', daysLeft: 28, thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7S88wnHTh2nEdXo4dNZGX9TjWa61hnqEScMueI3cCAYTv0SgOFiaOJXlDV2W_EJUJ0hDkuiP2-wJdYyNDAqriu0gim0RyUEVnK2ykHBLIH4c8GQ4BxPvhU9TEssYcbwLiog8bUtbnCND0Wm9Ku5zSnFsjVdxdc_4viMtPjuwshThF8JmlTXyqnmhtvNx-VKhRnl-JZXpD25GpMGSzfPVQadHhSNwf0pdyhqikv3dm6LxY258iZGShR1GtcwXjg42VCC_TmnW8bpRN' },
];

export const MemoriesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const [trashItems, setTrashItems] = useState<TrashItem[]>(initialTrashItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Photos' | 'Messages' | 'Files'>('All');

  const deleteAssets = (ids: number[]) => {
    const assetsToDelete = assets.filter(a => ids.includes(a.id));
    const newTrashItems: TrashItem[] = assetsToDelete.map(a => ({
      id: `trash-${a.id}-${Date.now()}`,
      name: a.title,
      type: a.type,
      dateDeleted: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      daysLeft: 30,
      thumbnail: a.url,
      details: a.type === 'photo' ? 'Image' : 'Asset'
    }));

    setAssets(prev => prev.filter(a => !ids.includes(a.id)));
    setTrashItems(prev => [...newTrashItems, ...prev]);
  };

  const restoreTrashItem = (id: string) => {
    const item = trashItems.find(i => i.id === id);
    if (item) {
      // In a real app, we'd restore the original asset object. 
      // For this demo, we'll just remove it from trash.
      setTrashItems(prev => prev.filter(i => i.id !== id));
    }
  };

  const deleteTrashItemForever = (id: string) => {
    setTrashItems(prev => prev.filter(i => i.id !== id));
  };

  const toggleFavorite = (id: number) => {
    setAssets(prev => prev.map(a => a.id === id ? { ...a, isFavorite: !a.isFavorite } : a));
  };

  const bulkToggleFavorite = (ids: number[]) => {
    const allFavorited = assets.filter(a => ids.includes(a.id)).every(a => a.isFavorite);
    setAssets(prev => prev.map(a => ids.includes(a.id) ? { ...a, isFavorite: !allFavorited } : a));
  };

  const value = {
    assets,
    trashItems,
    searchQuery,
    locationQuery,
    activeFilter,
    setSearchQuery,
    setLocationQuery,
    setActiveFilter,
    deleteAssets,
    restoreTrashItem,
    deleteTrashItemForever,
    toggleFavorite,
    bulkToggleFavorite
  };

  return <MemoriesContext.Provider value={value}>{children}</MemoriesContext.Provider>;
};

export const useMemories = () => {
  const context = useContext(MemoriesContext);
  if (context === undefined) {
    throw new Error('useMemories must be used within a MemoriesProvider');
  }
  return context;
};
