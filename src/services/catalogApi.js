async function getCollection(path, resource, signal) {
  const response = await fetch(path, { signal })

  if (!response.ok) {
    throw new Error(
      `${resource} request failed with status ${response.status}.`,
    )
  }

  const collection = await response.json()

  if (!Array.isArray(collection)) {
    throw new Error(`${resource} API returned an invalid response.`)
  }

  return collection
}

export function getMeals(signal) {
  return getCollection('/api/meals', 'Meals', signal)
}

export function getRestaurants(signal) {
  return getCollection('/api/restaurants', 'Restaurants', signal)
}
