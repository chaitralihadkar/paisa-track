import { useState } from "react";
import AddUpdateTransaction from "../components/AddUpdateTransaction";
import NoTransactionRecord from "./NoTransactionRecord";
import { BarChart } from "@mui/x-charts/BarChart";
import type { ITransactionRecord, IExpenseRecord, IIncomeRecord } from "../components/Interfaces";

// We use this to create 12 monthly objects for the chart.
const months : string[] = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

// Function that formats the amount in Indian currency format (₹ 50,000), replacing null/undefined with 0.
const valueFormatter = (value: number | null) =>
  `₹${(value ?? 0).toLocaleString("en-IN")}`;

const Transactions = () => {
  // useEffect(()=>{
  //   const updatedSortedArray = allRecords.sort((a, b) => new Date(a.date) - new Date(b.date));

  //   setAllRecords(updatedSortedArray);

  //   localStorage.setItem(
  //       "allRecords",
  //       JSON.stringify(updatedSortedArray),
  //     );
  // })

  const [isOverlayOpen, setIsOverlayOpen] = useState<boolean>(false);
  const [isAddClicked, setIsAddClicked] = useState<boolean>(false);

  //if key "allUserIncomeRecords" exists, it returns saved string, else it uses string "[]", and then it converts string "[]" into empty array [] using JSON.parse
  const [allUserIncomeRecords, setAllUserIncomeRecords] = useState<IIncomeRecord[]>(
    JSON.parse(localStorage.getItem("allUserIncomeRecords") || "[]"),
  );

  //if key "allUserExpenseRecords" exists, it returns saved string, else it uses string "[]", and then it converts string "[]" into empty array [] using JSON.parse
  const [allUserExpenseRecords, setAllUserExpenseRecords] = useState<IExpenseRecord[]>(
    JSON.parse(localStorage.getItem("allUserExpenseRecords") || "[]"),
  );

  //if key "allRecords" exists, it returns saved string, else it uses string "[]", and then it converts string "[]" into empty array [] using JSON.parse
  const [allRecords, setAllRecords] = useState<ITransactionRecord[]>(
    JSON.parse(localStorage.getItem("allRecords") || "[]"),
  );

  // Stores the current year.
  const year = new Date().getFullYear();

  // Create an array of objects, with one object for each month.
  // Each month's Income, Balance and Expense are initially set to 0.
  const rows = months.map((month) => ({
    month,
    Income: 0,
    Expense: 0,
    Balance: 0,
  }));

  // Loop through allRecords (income and expense record)
  allRecords.forEach((record:ITransactionRecord) => {
    // Convert the record's date string into a JavaScript Date object
    const date = new Date(record.date);

    // Check whether the record belongs to the selected year.
    // If it belongs to another year, skip the record.
    if (date.getFullYear() !== year) return;

    // Get the corresponding month row from the rows array.
    // getMonth() returns 0 for January, 1 for February, ... 11 for December.
    const row = rows[date.getMonth()];

    // Convert the category into lowercase
    const category = record.category.toLowerCase();

    // If the record is an income, add its amount to that month's total income.
    if (category === "income") {
      row.Income += record.amount;
    }

    // If the record is an expense, add its amount to that month's total expense.
    if (category === "expense"){
      row.Expense += record.amount;
    } 

    // balance = income - expense
    row.Balance = row.Income - row.Expense;
  });

  // Stores the selected record (useful when edit button is clicked), null means no record is selected.
  const [selectedRecord, setSelectedRecord] = useState<ITransactionRecord | null>(null);

  const handleAddButton = () => {
    setIsOverlayOpen(!isOverlayOpen);
    setIsAddClicked(true);

    //if edit button is clicked, it stores selectedRecord, suppose, without making changes (editing) , user clicked on close button, and then clicked on add button, the previously stored selectedRecord should set to null to ensure no record is selected
    setSelectedRecord(null);
  };

  const handleUpdateButton = (index: number) => {
    setIsOverlayOpen(!isOverlayOpen);
    setIsAddClicked(false);

    //selectedItem : stores edited data for selected item, so it can be shown on "AddUpdateRecord" overlay
    const selectedItem : ITransactionRecord = {
      id: allRecords[index].id,
      category: allRecords[index].category,
      title: allRecords[index].title,
      description: allRecords[index].description,
      amount: allRecords[index].amount,
      date: allRecords[index].date,
    };

    //updates react state using setSelectedRecord so UI can re-render selected item (selectedItem)
    setSelectedRecord(selectedItem);
  };

  //delete specific element from array and show it on transaction page
  function handleDeleteButton(index: number) {
    //the item which user want to delete , it's id is stored in "selectedId"
    const selectedId = allRecords[index].id;

    //filter method is used to filter out required elements, then the array is stored in updatedRecords, this helps to delete element with selectedId (reason for good practice : filter() creates a new array without modifying the original)
    const updatedRecords = allRecords.filter((record) => {
      return record.id !== selectedId;
    });

    //updates react state using setAllRecords so UI can re-render updated data (updatedRecords)
    setAllRecords(updatedRecords);

    //stringifies and saves updated array (updatedRecords) permanently in browser's localStorage key named "allRecords" until removed
    localStorage.setItem("allRecords", JSON.stringify(updatedRecords));

    //If the selected record which user deleted in transaction should be deleted in the other pages of income and expense, so for that, we have check the category of selected record, this checks for income record
    if (allRecords[index].category == "Income") {
      //filter method is used to filter out required elements, then the array is stored in updatedIncomeRecords, this helps to delete element with selectedId (reason for good practice : filter() creates a new array without modifying the original)
      const updatedIncomeRecords = allUserIncomeRecords.filter(
        (incomeRecord) => {
          return incomeRecord.id !== selectedId;
        },
      );

      //updates react state using setAllUserIncomeRecords so UI can re-render updated data (updatedIncomeRecords)
      setAllUserIncomeRecords(updatedIncomeRecords);

      //stringifies and saves updated array (updatedIncomeRecords) permanently in browser's localStorage key named "allUserIncomeRecords" until removed
      localStorage.setItem(
        "allUserIncomeRecords",
        JSON.stringify(updatedIncomeRecords),
      );
    }
    //if category is expense
    else {
      //filter method is used to filter out required elements, then the array is stored in updatedExpenseRecords, this helps to delete element with selectedId (reason for good practice : filter() creates a new array without modifying the original)
      const updatedExpenseRecords = allUserExpenseRecords.filter(
        (expenseRecord) => {
          return expenseRecord.id !== selectedId;
        },
      );

      //updates react state using setAllUserExpenseRecords so UI can re-render updated data (updatedExpenseRecords)
      setAllUserExpenseRecords(updatedExpenseRecords);

      //stringifies and saves updated array (updatedExpenseRecords) permanently in browser's localStorage key named "allUserExpenseRecords" until removed
      localStorage.setItem(
        "allUserExpenseRecords",
        JSON.stringify(updatedExpenseRecords),
      );
    }
  }

  const formatDate = (date: string) => {
    const [year, month, day] = date.split("-");
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="min-h-screen px-2 py-2 md:px-4 md:py-4 xl:px-6 xl:py-6 2xl:px-8 2xl:py-8">
      {/* check for data in allRecords, if it's empty, show NoTransationRecord page else show Income page */}
      {allRecords.length === 0 ? (
        // Passes data and their state update function to NoTransactionRecord component using props (Parent-to-Child communication)
        <NoTransactionRecord
          allRecords={allRecords}
          setAllRecords={setAllRecords}
          allUserExpenseRecords={allUserExpenseRecords}
          setAllUserExpenseRecords={setAllUserExpenseRecords}
          allUserIncomeRecords={allUserIncomeRecords}
          setAllUserIncomeRecords={setAllUserIncomeRecords}
        />
      ) : (
        <div className="flex flex-col text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 items-center">
          {/* All transactions records */}
          <div className="flex justify-between items-end font-bold text-blue-950 w-full">
            <h1 className="text-sm sm:text-xl">All Transactions</h1>
            <div className="flex gap-2">
              <button onClick={handleAddButton}>
                <img
                  src="src/assets/add.png"
                  alt="Add"
                  className="w-5 sm:w-6 md:w-7 lg:w-8 xl:w-9 2xl:w-10 rounded-full"
                />
              </button>

              <span className="flex text-center px-1.5 border-3 border-blue-900 rounded-full bg-blue-50">
                {allRecords.length} transactions
              </span>
            </div>
          </div>

          <table className=" w-full text-sm sm:text-xl text-center border-3 border-blue-900 rounded-xl bg-blue-50">
            <thead>
              <tr className="border-3 border-blue-900">
                <th className="border-3 border-blue-900">Category</th>
                <th className="border-3 border-blue-900">Title</th>
                <th className="border-3 border-blue-900">Description</th>
                <th className="border-3 border-blue-900">Amount</th>
                <th className="border-3 border-blue-900">Date</th>
                <th className="border-3 border-blue-900">Action</th>
              </tr>
            </thead>

            <tbody>
              {allRecords.map((record : ITransactionRecord, index:number) => {
                return (
                  <tr key={record.id}>
                    <td className="border-3 border-blue-900">
                      {record.category}
                    </td>
                    <td className="border-3 border-blue-900">{record.title}</td>
                    <td className="border-3 border-blue-900">
                      {record.description}
                    </td>
                    <td className="border-3 border-blue-900">
                      <div className="flex justify-center items-center gap-1">
                        {record.category == "Income" ? (
                          <>
                            <span className="text-green-500 font-bold text-xl sm:text-2xl">
                              +
                            </span>
                            <span>₹ {record.amount.toLocaleString("en-IN")}</span>
                          </>
                        ) : (
                          <>
                            <span className="text-red-500 font-bold text-xl sm:text-2xl">
                              -
                            </span>
                            <span>₹ {record.amount.toLocaleString("en-IN")}</span>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="border-3 border-blue-900">{formatDate(record.date)}</td>
                    <td className="border-3 border-blue-900">
                      <div className="flex flex-col sm:flex-row sm:justify-evenly w-full items-center justify-center gap-1 p-1">
                        <button
                          onClick={() => handleUpdateButton(index)}
                          className="flex gap-1 rounded-xl px-1 bg-blue-100 border-2 border-blue-600 text-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteButton(index)}
                          className="rounded-xl px-1 bg-red-100 border-2 border-red-600 text-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <button
            onClick={handleAddButton}
            className="w-fit flex gap-1.5 px-3 py-1 border-3 border-blue-900 rounded-full bg-blue-50 font-bold text-blue-950"
          >
            <img
              src="src/assets/plus.png"
              alt="Add"
              className="w-5 sm:w-6 md:w-7 lg:w-8 xl:w-9 2xl:w-10 rounded-full"
            />
            Add Transaction
          </button>

          <div className="w-full border-2 border-blue-900 rounded-2xl bg-blue-50 p-2">
            <h2 className="text-center font-semibold text-blue-900">
              Transaction Report {year}
            </h2>

            <BarChart

            // Pass the monthly transaction data to the BarChart.
            // Each object in rows represents one month with its Income, Expense and Balance.
              dataset={rows}
              
              xAxis={[
                {
                  // Use the "month" property from each object as the X-axis label.
                  dataKey: "month",

                  // Displays all month labels.
                  tickLabelInterval: () => true,

                  // Rotates month labels to avoid overlapping.
                  tickLabelStyle: { angle: -45, textAnchor: "end" },
                  
                  height: 50,
                },
              ]}

              // Configuration for the vertical axis.
              yAxis={[{ label: "Amount (₹)", width: 70 }]}

               // Define which values should be displayed as bars in the chart.
              series={[
                {
                  dataKey: "Balance",
                  label: "Total Balance",
                  color: "blue",
                  valueFormatter,
                },
                {
                  dataKey: "Income",
                  label: "Income",
                  color: "#388e3c",
                  valueFormatter,
                },
                {
                  dataKey: "Expense",
                  label: "Expense",
                  color: "#f4511e",
                  valueFormatter,
                },
              ]}
              height={300}
            />
          </div>
        </div>
      )}

      {isOverlayOpen && (
        <div className="fixed bg-black/50 top-0 bottom-0 right-0 left-0">
          {/*Passes data and state setter functions to AddUpdateTransaction through props (Parent-to-Child communication) */}
          <AddUpdateTransaction
            isOverlayOpen={isOverlayOpen}
            setIsOverlayOpen={setIsOverlayOpen}
            isAddClicked={isAddClicked}
            allRecords={allRecords}
            setAllRecords={setAllRecords}
            allUserIncomeRecords={allUserIncomeRecords}
            setAllUserIncomeRecords={setAllUserIncomeRecords}
            allUserExpenseRecords={allUserExpenseRecords}
            setAllUserExpenseRecords={setAllUserExpenseRecords}
            selectedRecord={selectedRecord}
          />
        </div>
      )}
    </div>
  );
};

export default Transactions;
