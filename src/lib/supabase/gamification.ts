
export const triggerReward = (type: 'TASK_COMPLETE' | 'FINANCE_LOG' | 'LOGIN_STREAK') => {
  const rewards = {
    TASK_COMPLETE: { coins: 10, pullChance: 0.3 },
    FINANCE_LOG: { coins: 5, pullChance: 0.7 },
    LOGIN_STREAK: { coins: 50, pullChance: 1 }
  };

  const reward = rewards[type];
  

  fetch('/api/gamification/reward', {
    method: 'POST',
    body: JSON.stringify(reward)
  });

  return reward;
};


export const openGachaBox = (userId: string) => {
  const rarities = [
    { name: 'Common', weight: 70 },
    { name: 'Rare', weight: 20 },
    { name: 'Epic', weight: 8 },
    { name: 'Legendary', weight: 2 }
  ];
  
  const totalWeight = rarities.reduce((sum, r) => sum + r.weight, 0);
  const random = Math.random() * totalWeight;
  
  let selected;
  for (const rarity of rarities) {
    if (random <= rarity.weight) {
      selected = rarity;
      break;
    }
  }
  

  return selected;
};