function matchWinner(teamAGoals, teamBGoals) {
  if (typeof teamAGoals !== "number" || typeof teamBGoals !== "number") {
    return "Invalid" ;
  }
  if (teamAGoals > teamBGoals) {
    return "Team A Won" ;
  } else if (teamBGoals > teamAGoals) {
    return "Team B Won" ;
  } else if (teamAGoals === teamBGoals) {
    return "Draw" ;
  }
}

function isElevatorSafe(weights) {
  if (!Array.isArray(weights)) {
    return "Invalid" ;
  }
  let totalWeight = 0 ;
  for (let weight of weights) {
    totalWeight += weight ;
  }
  if (totalWeight <= 400) {
    return true ;
  } else if (totalWeight > 400) {
    return false ;
  }
}

function calculateAiCost(tokensUsed) {
  if (typeof tokensUsed !== "number" || tokensUsed < 0) {
    return "Invalid" ;
  }
  if (tokensUsed <= 500) {
    return 0 ;
  }

  let payableTokens = tokensUsed - 500 ;

  let payableTokensUnit = Math.floor(payableTokens / 100) ;

  const tokensRate = 5 ;

  return tokensRate * payableTokensUnit ;
}

function topRatedRestaurant(restaurants) {
  if (!Array.isArray(restaurants) || restaurants.length === 0) {
    return "Invalid" ;
  }

  let highestRatedRestaurant = restaurants[0] ;
  for (let i = 1 ; i < restaurants.length ; i++) {
    let currentRestaurant = restaurants[i] ;
    if (currentRestaurant.rating > highestRatedRestaurant.rating) {
      highestRatedRestaurant = currentRestaurant ;
    }
  }
  return highestRatedRestaurant.name.toUpperCase() ;
}

function averageResponseTime(times) {
  if (!Array.isArray(times) || times.length === 0) {
    return "Invalid" ;
  }

  let totalResponseTime = 0 ;
  for (let i = 0 ; i < times.length ; i++) {
    if (typeof times[i] !== "number") {
      return "Invalid" ;
    }
    totalResponseTime += times[i] ;
  }

  return totalResponseTime / times.length ;
}