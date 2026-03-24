// 4 main purposes
// store book inventory - through an object
// display book inventory
// add new titles + check if title is already in inventory
// display low stock titles

// Book inventory

let dictionary = {
    1:{
        title:'Hunger Games',
        author: 'Suzanne Collins',
        genre: 'Dystopian',
        quantity:'3'
    },
    2: {
        title: 'One of us is Lying',
        author: ' Karen McManus',
        genre: 'Mystery',
        quantity: ' 15 '

    },
    3: {
        title: 'Perks of Being a Wallflower',
        author: 'Stephen Chbosky',
        genre: 'Fiction',
        quantity: '4'
    },
    4: {
        title: 'Divergent',
        author: 'Veronica Roth',
        genre: 'Dystopian',
        quantity: '8'
    }

}

// Display book inventory


let allBooks = document.getElementById("booksBookInventory")

function displayBookInventory() {

    len = Object.keys(dictionary).length;
    document.getElementById("totalTitles").innerHTML = len
    totalBooks = document.getElementById("totalBooks");
    totalBooks.innerHTML = ""
    let booksNumber = 0
    allBooks.innerHTML = " ";
    for (let i = 0; i < len; i++) {
        let printTitle = (dictionary[i+1]['title'])
        let printAuthor = (dictionary[i+1]['author'])
        let printGenre = (dictionary[i+1]['genre'])
        let printQuantity = (dictionary[i+1]['quantity'])
        allBooks.innerHTML += "<div class='printBooksDiv'> " + printTitle +"</br>" + printAuthor +"</br>" + printGenre + "</br>" + "Stock: " + printQuantity + "<span> </span> </div>";
        booksNumber += Number(dictionary[i+1]['quantity'])

        if (printQuantity <= 3) {
            allBooks.innerHTML += "⚠️"
            } else {
            }
    }
    totalBooks.innerHTML += booksNumber
}


    // check for values already in the dictionary
    let changeQuantity
    let a
    function checkBooks () {
    changeQuantity = false;

    for (a = 0; a < len; a++) {
        if ((((dictionary[a+1]['title']).toLowerCase()) == (newTitle.toLowerCase())) && ((dictionary[a+1]['author']).toLowerCase()) == (newAuthor.toLowerCase()) && ((dictionary[a+1]['genre']).toLowerCase()) == (newGenre.toLowerCase())) {
        
            return a, changeQuantity = true;
        } else {
        continue
        }
    }
}

// Add new titles

let newTitle
let newAuthor
let newGenre
let newQuantity
let newBookTitle
let newBookAuthor
let newBookGenre
let newBookQuantity

function addNewTitles() {
    newTitle = (document.getElementById("newBookTitle")).value
    newAuthor = (document.getElementById("newBookAuthor")).value
    newGenre = (document.getElementById("newBookGenre")).value
    newQuantity = (document.getElementById("newBookQuantity")).value
    newQuantity = Number(newQuantity)

    newBookTitle = (document.getElementById("newBookTitle"))
    newBookAuthor = (document.getElementById("newBookAuthor"))
    newBookGenre = (document.getElementById("newBookGenre"))
    newBookQuantity = (document.getElementById("newBookQuantity"))
   
    checkBooks ()
    if (newQuantity <= 0 || isNaN(newQuantity) ) { // if quantity is not a number, it wont add to inventory
        newBookTitle.value = ""
        newBookAuthor.value = ""
        newBookGenre.value = ""
        newBookQuantity.value = ""
        
    } else if (changeQuantity == true) {
        dictionary[a+1]['quantity'] = Number((dictionary[a+1]['quantity'])) + newQuantity 
        displayBookInventory()
        newBookTitle.value = ""
        newBookAuthor.value = ""
        newBookGenre.value = ""
        newBookQuantity.value = ""
        displayLowStock()

     } else {
    //    clear input values
        newBookTitle.value = ""
        newBookAuthor.value = ""
        newBookGenre.value = ""
        newBookQuantity.value = ""

        newNumber = (len + 1).toString()

       dictionary[newNumber] = {
           title: newTitle,
          author: newAuthor,
           genre: newGenre,
          quantity: newQuantity

        }
    }   
 // add to dictionary
        displayBookInventory()
        displayLowStock()
}
      


// Display low stock titles
let 
lowStockBooks = document.getElementById("booksLowStock")
let b
function displayLowStock() {

    lowStockBooks.innerHTML = ""
    for (b = 0; b < len; b++) {
            let lowQuantTitle = (dictionary[b+1]['title'])
            let lowQuantAuthor = (dictionary[b+1]['author'])
            let lowQuantGenre = (dictionary[b+1]['genre'])
            let lowQuantQuantity = (dictionary[b+1]['quantity'])

        if (Number((dictionary[b+1]['quantity'])) <= 3)
            lowStockBooks.innerHTML += "<div class = 'lowQuantBooks'> " + lowQuantTitle + "</br>" + lowQuantAuthor + "</br>" + lowQuantGenre + "</br>" + lowQuantQuantity + "⚠️</div>"


    }
}

displayBookInventory()
displayLowStock()

// searches the inventory to see if anything that is searched is in the inventory
let c
let searchBooks
let searchBooksSearch

function searchInventory()   {
    searchBooks = document.getElementById("searchAllBooks");
    searchBooksSearch = searchBooks.value;
    allBooks.innerHTML = "";
    for (c = 0; c < len; c++) {
    
       
        if (searchBooksSearch.replaceAll(" ", "") == "") {
            displayBookInventory()
            break
            } else if (((dictionary[c+1]['title']).toLowerCase().includes(searchBooksSearch.toLowerCase()))) {
            
            allBooks.innerHTML += "<div class='printBooksDiv'> " + dictionary[c+1]['title'] +"</br>" + dictionary[c+1]['author'] +"</br>" + dictionary[c+1]['genre'] + "</br>" + "Stock: " +  + dictionary[c+1]['quantity'] + "<span> </span> </div>"; 
                if (Number(dictionary[c+1]['quantity']) <= 3) {
                    allBooks.innerHTML += "⚠️" 
                } else {
                    continue
                }
            } else {
                continue
            }
        // for every loop get the dictionary title for that and see if it contains the search 
    }

}

//searches the low stock to see if anything that is searched is in low stock
let d
let searchLow
let searchLowSearch
function searchLowStock() {
    searchLow = document.getElementById("searchLowStock")
    searchLowSearch = searchLow.value
    lowStockBooks.innerHTML = ""
    // let listLowStock

        for (let g = 0; g < len; g++) {
            if (dictionary[g+1]['quantity'] <= 3) {
                // listLowStock.push(g+1)
                if (searchLowSearch.replaceAll(" ", "") == "") {
                    
                    lowStockBooks.innerHTML += "<div class = 'lowQuantBooks'> " + dictionary[g+1]['title'] + "</br>" + dictionary[g+1]['author'] + "</br>" + dictionary[g+1]['genre'] + "</br>" + dictionary[g+1]['quantity'] + "⚠️</div>"
                }
              else if (((dictionary[g+1]['title']).toLowerCase()).includes(searchLowSearch.toLowerCase())){

                lowStockBooks.innerHTML += "<div class = 'lowQuantBooks'> " + dictionary[g+1]['title'] + "</br>" + dictionary[g+1]['author'] + "</br>" + dictionary[g+1]['genre'] + "</br>" + dictionary[g+1]['quantity'] + "⚠️</div>"
                
                }
        }
        
    }
}
