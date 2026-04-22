const cocktails = () => {
  // Hämta ut allt som behövs från DOM
  const searchForm = document.querySelector(".search-form")
  const input = document.querySelector(".search-form__input")
  const resultContainer = document.querySelector(".results")

  // FUNKTIONER

  const getCocktails = async (searchQuery) => {
    //   variabel för sökväg
    const url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchQuery}`

    try {
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`Response value: ${response.status}`)
      }

      const cocktails = await response.json()

      return cocktails
    } catch (error) {
      console.log("No drinks")
      return
    }
  }

  const showResults = (results) => {
    // rensa eventuella tidigare resultat
    resultContainer.innerHTML = ""

    if (!results) {
      console.log("No drinks")
      return
    }

    results.forEach((drink) => {
      const cocktailName = drink.strDrink
      const cocktailThumb = drink.strDrinkThumb
      const cocktailInstructions = drink.strInstructions

      const cocktailElement = document.createElement("div")
      cocktailElement.classList.add("drink")

      const drinkTemplate = `
        <h2>${cocktailName}</h2>

        <img src="${cocktailThumb}" />

        <div>${cocktailInstructions}</div>
        `

      cocktailElement.innerHTML = drinkTemplate

      resultContainer.append(cocktailElement)
    })
  }

  const handleSubmit = async (event) => {
    // hindra att sidan laddas om vid submit
    event.preventDefault()

    // ta emot söksträngen
    const inputValue = input.value

    // anropa api för att söka cocktails, ta emot resultatet i en variabel
    const results = await getCocktails(inputValue)

    // skriva ut resultat på skärmen
    showResults(results.drinks)
  }

  // Eventlyssnare
  searchForm.addEventListener("submit", handleSubmit)
}

cocktails()
