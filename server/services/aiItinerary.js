class AIItineraryGenerator {
  constructor() {
    this.activityTemplates = {
      adventure: {
        activities: [
          { name: 'Hiking Adventure', type: 'adventure', duration: 240, cost: 50 },
          { name: 'Rock Climbing', type: 'adventure', duration: 180, cost: 80 },
          { name: 'Water Sports', type: 'adventure', duration: 120, cost: 60 },
          { name: 'Zip Lining', type: 'adventure', duration: 90, cost: 45 }
        ]
      },
      leisure: {
        activities: [
          { name: 'Spa & Wellness', type: 'leisure', duration: 120, cost: 100 },
          { name: 'Beach Relaxation', type: 'leisure', duration: 180, cost: 20 },
          { name: 'Golf Course Visit', type: 'leisure', duration: 240, cost: 80 },
          { name: 'Wine Tasting', type: 'leisure', duration: 150, cost: 60 }
        ]
      },
      cultural: {
        activities: [
          { name: 'Museum Visit', type: 'culture', duration: 180, cost: 25 },
          { name: 'Historical Tour', type: 'culture', duration: 240, cost: 40 },
          { name: 'Local Cooking Class', type: 'culture', duration: 180, cost: 70 },
          { name: 'Art Gallery', type: 'culture', duration: 120, cost: 15 }
        ]
      }
    };

    this.cityData = {
      'Paris': { country: 'France', costIndex: 'high', popularity: 'very high' },
      'Tokyo': { country: 'Japan', costIndex: 'high', popularity: 'very high' },
      'New York': { country: 'USA', costIndex: 'very high', popularity: 'very high' },
      'Bangkok': { country: 'Thailand', costIndex: 'medium', popularity: 'high' },
      'Barcelona': { country: 'Spain', costIndex: 'medium', popularity: 'high' },
      'Sydney': { country: 'Australia', costIndex: 'high', popularity: 'high' },
      'Cape Town': { country: 'South Africa', costIndex: 'medium', popularity: 'medium' },
      'Istanbul': { country: 'Turkey', costIndex: 'medium', popularity: 'high' },
      'Singapore': { country: 'Singapore', costIndex: 'high', popularity: 'high' },
      'Rio de Janeiro': { country: 'Brazil', costIndex: 'medium', popularity: 'high' }
    };
  }

  generateItinerary(tripData) {
    const { tripName, cities, startDate, endDate, budget, travelStyle, numberOfPeople } = tripData;
    
    const totalDays = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
    const budgetPerDay = budget / totalDays;
    const budgetPerPerson = budgetPerDay / numberOfPeople;
    
    const itinerary = {
      tripName,
      totalDays,
      totalCost: 0,
      days: []
    };

    let currentDate = new Date(startDate);
    
    for (let day = 1; day <= totalDays; day++) {
      const cityIndex = Math.min(Math.floor((day - 1) / Math.ceil(totalDays / cities.length)), cities.length - 1);
      const currentCity = cities[cityIndex];
      
      const dayItinerary = this.generateDayPlan(
        day,
        currentDate,
        currentCity,
        budgetPerPerson,
        travelStyle,
        numberOfPeople
      );
      
      itinerary.days.push(dayItinerary);
      itinerary.totalCost += dayItinerary.totalCost;
      
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return itinerary;
  }

  generateDayPlan(day, date, city, budgetPerPerson, travelStyle, numberOfPeople) {
    const cityInfo = this.cityData[city] || { country: 'Unknown', costIndex: 'medium', popularity: 'medium' };
    
    // Adjust budget based on city cost index
    const costMultiplier = this.getCostMultiplier(cityInfo.costIndex);
    const adjustedBudget = budgetPerPerson * costMultiplier;
    
    // Select activities based on travel style
    const styleActivities = this.activityTemplates[travelStyle]?.activities || this.activityTemplates.leisure.activities;
    
    // Generate 3-4 activities per day
    const numActivities = Math.floor(Math.random() * 2) + 3;
    const selectedActivities = this.selectRandomActivities(styleActivities, numActivities, adjustedBudget);
    
    // Add accommodation and transport costs
    const accommodationCost = this.calculateAccommodationCost(cityInfo.costIndex, numberOfPeople);
    const transportCost = this.calculateTransportCost(cityInfo.costIndex);
    
    const totalCost = selectedActivities.reduce((sum, activity) => sum + activity.estimatedCost, 0) + 
                     accommodationCost + transportCost;
    
    return {
      day,
      date: date.toISOString().split('T')[0],
      city,
      country: cityInfo.country,
      activities: selectedActivities,
      accommodation: {
        name: `${city} Hotel`,
        type: 'Hotel',
        cost: accommodationCost,
        address: `${city} City Center`
      },
      transport: {
        from: city,
        to: city,
        mode: 'Local Transport',
        cost: transportCost,
        duration: 60
      },
      totalCost
    };
  }

  selectRandomActivities(activities, count, maxBudget) {
    const shuffled = [...activities].sort(() => 0.5 - Math.random());
    const selected = [];
    let remainingBudget = maxBudget;
    
    for (const activity of shuffled) {
      if (selected.length >= count) break;
      
      // Adjust cost based on remaining budget
      const adjustedCost = Math.min(activity.cost, remainingBudget * 0.4);
      
      if (adjustedCost > 0) {
        selected.push({
          ...activity,
          estimatedCost: adjustedCost,
          startTime: this.generateTimeSlot(selected.length),
          endTime: this.generateTimeSlot(selected.length + 1),
          location: {
            address: 'City Center',
            coordinates: { lat: 0, lng: 0 }
          },
          notes: `Enjoy this ${activity.type} activity in the city`
        });
        
        remainingBudget -= adjustedCost;
      }
    }
    
    return selected;
  }

  generateTimeSlot(activityIndex) {
    const baseHour = 9 + (activityIndex * 2);
    return `${baseHour.toString().padStart(2, '0')}:00`;
  }

  getCostMultiplier(costIndex) {
    const multipliers = {
      'very low': 0.5,
      'low': 0.7,
      'medium': 1.0,
      'high': 1.3,
      'very high': 1.6
    };
    return multipliers[costIndex] || 1.0;
  }

  calculateAccommodationCost(costIndex, numberOfPeople) {
    const baseCost = 80;
    const multiplier = this.getCostMultiplier(costIndex);
    return Math.round(baseCost * multiplier * numberOfPeople);
  }

  calculateTransportCost(costIndex) {
    const baseCost = 20;
    const multiplier = this.getCostMultiplier(costIndex);
    return Math.round(baseCost * multiplier);
  }

  // Method to get city information for search
  searchCities(query) {
    const results = [];
    for (const [city, info] of Object.entries(this.cityData)) {
      if (city.toLowerCase().includes(query.toLowerCase()) || 
          info.country.toLowerCase().includes(query.toLowerCase())) {
        results.push({
          city,
          country: info.country,
          costIndex: info.costIndex,
          popularity: info.popularity
        });
      }
    }
    return results.slice(0, 10); // Limit to 10 results
  }

  // Method to get activities for search
  searchActivities(filters = {}) {
    let allActivities = [];
    
    // Combine all activity types
    Object.values(this.activityTemplates).forEach(style => {
      allActivities = allActivities.concat(style.activities);
    });
    
    // Apply filters
    if (filters.type) {
      allActivities = allActivities.filter(activity => activity.type === filters.type);
    }
    
    if (filters.maxCost) {
      allActivities = allActivities.filter(activity => activity.estimatedCost <= filters.maxCost);
    }
    
    if (filters.maxDuration) {
      allActivities = allActivities.filter(activity => activity.duration <= filters.maxDuration);
    }
    
    return allActivities.slice(0, 20); // Limit to 20 results
  }
}

module.exports = new AIItineraryGenerator();
