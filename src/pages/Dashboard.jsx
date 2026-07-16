import { useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function Dashboard() {

  const [showExpenseForm, setShowExpenseForm] = useState(false);

  const [expenses, setExpenses] = useState([
    { title: "Food", amount: 350 },
    { title: "Travel", amount: 600 },
    { title: "Shopping", amount: 1200 },
    { title: "Electricity Bill", amount: 900 },
  ]);


  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
    setShowExpenseForm(false);
  };


  const deleteExpense = (index) => {
    const updatedExpenses = expenses.filter((_, i) => i !== index);
    setExpenses(updatedExpenses);
  };


  const totalExpense = expenses.reduce(
    (total, item) => total + Number(item.amount),
    0
  );


  const income = 40000;
  const balance = income - totalExpense;


  const chartData = [
    {
      name: "Food",
      value: expenses
        .filter((item) => item.title.includes("Food"))
        .reduce((a, b) => a + Number(b.amount), 0),
    },
    {
      name: "Travel",
      value: expenses
        .filter((item) => item.title.includes("Travel"))
        .reduce((a, b) => a + Number(b.amount), 0),
    },
    {
      name: "Shopping",
      value: expenses
        .filter((item) => item.title.includes("Shopping"))
        .reduce((a, b) => a + Number(b.amount), 0),
    },
    {
      name: "Bills",
      value: expenses
        .filter((item) => item.title.includes("Electricity"))
        .reduce((a, b) => a + Number(b.amount), 0),
    },
  ];


  return (
    <div className="dashboard">

      <h1>📊 Dashboard</h1>


      <div className="dashboard-cards">

        <div className="dash-card">
          <h3>💰 Total Balance</h3>
          <h2>₹{balance}</h2>
        </div>


        <div className="dash-card">
          <h3>📈 Income</h3>
          <h2>₹{income}</h2>
        </div>


        <div className="dash-card">
          <h3>📉 Expenses</h3>
          <h2>₹{totalExpense}</h2>
        </div>

      </div>



      {!showExpenseForm ? (

        <button
          className="add-btn"
          onClick={() => setShowExpenseForm(true)}
        >
          ➕ Add Expense
        </button>

      ) : (

        <>
          <button
            className="cancel-btn"
            onClick={() => setShowExpenseForm(false)}
          >
            Cancel
          </button>

          <ExpenseForm addExpense={addExpense} />

        </>

      )}



      <div className="transactions">

        <h2>📋 Recent Transactions</h2>

        <ul>

          {expenses.map((expense,index)=>(

            <li key={index}>

              {expense.title} - ₹{expense.amount}


              <button
                className="delete-btn"
                onClick={() => deleteExpense(index)}
              >
                ❌ Delete
              </button>

            </li>

          ))}

        </ul>

      </div>



      <div className="chart-box">

        <h2>📊 Expense Category Analysis</h2>

        <PieChart width={350} height={300}>

          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
          >

            {chartData.map((entry,index)=>(
              <Cell key={index}/>
            ))}

          </Pie>

          <Tooltip />
          <Legend />

        </PieChart>

      </div>



      <div className="ai-card">

        <h2>🤖 AI Suggestion</h2>

        <p>
          Keep tracking your daily expenses.
          <br />
          Saving a little every day helps build a better financial future.
        </p>

      </div>


    </div>
  );
}


export default Dashboard;