const expForm = document.getElementById('exp-form')
const expTitle = document.getElementById('exp-title')
const expAmt = document.getElementById('exp-amt')
const expCategory = document.getElementById('exp-category')
const expDesc = document.getElementById('exp-desc')
const expList = document.getElementById('exp-list')
const expCounter = document.getElementById('total-exp-counter')

const API_URL = "http://localhost:3000/api/listings";

async function loadExpenses(){
    try{
        const response = await fetch(API_URL)
        const result = await response.json()

        if(!response.ok){
            throw new Error(result.message || "Could not load Expenses")
        }

        const expenses = result.listings

        expList.innerHTML = ""

        expenses.forEach(expense => {
            const li = document.createElement('li')
            const title = document.createElement('span')
            title.textContent = expense.title

            const deleteButton = document.createElement('button')
            deleteButton.textContent = "Delete"
            deleteButton.classList.add('delete-btn')
            deleteButton.addEventListener('click', ()=>{
                deleteExpense(expense._id)
            })

            const actions = document.createElement('div')
            actions.append(deleteButton)
            const info = document.createElement('div')
            info.classList.add('exp-info')
            info.append(title)

            if (expense.description && expense.description !== "not given") {
                const desc = document.createElement('small')
                desc.textContent = expense.description
                info.append(desc)
            }

            li.append(info, actions)
            expList.appendChild(li)
        })
    } catch(err){
        console.error(error)
    }
}

expForm.addEventListener("submit", async(event)=>{
    event.preventDefault()

    const title = expTitle.value.trim()
    const amount = expAmt.value.trim()
    const category = expCategory.value
    let description = expDesc.value.trim()

    if(!description.trim()) {
        description = "not given"
    }

    try{
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, amount, category, description })
        })

        const result = await response.json()

        if(!response.ok){
            throw new Error(result.message || "Could not add Expense")
            return
        }

        expTitle.value = expAmt.value = expDesc.value = ""
        loadExpenses()

    } catch(err){
        console.error(err)
    }
})

async function deleteExpense(id){
    try{
        const response = await fetch(API_URL, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id })
        })
        if (!response.ok) {
            message.textContent = result.message || "Could not delete ticket.";
            return;
        }

        loadExpenses();
    } catch(err){
        console.error(err)
    }
}

loadExpenses()