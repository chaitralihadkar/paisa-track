import { useState } from "react";
import AddUpdateIncome from "../components/AddUpdateIncome";
import NoIncomeRecord from "./NoIncomeRecord";
import { BarChart } from "@mui/x-charts/BarChart";
import type { IIncomeRecord, ITransactionRecord } from "../components/Interfaces";

// We use this to create 12 monthly objects for the chart.
const months : string[] = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];

// Function that formats the amount in Indian currency format (₹ 50,000), replacing null/undefined with 0.
const valueFormatter = (value: number | null) =>
  `₹${(value ?? 0).toLocaleString("en-IN")}`;

const Income = () => {

  const [isOverlayOpen, setIsOverlayOpen] = useState<boolean>(false);
  const [isAddClicked, setIsAddClicked] = useState<boolean>(false);

  //if key "allUserIncomeRecords" exists, it returns saved string, else it uses string "[]", and then it converts string "[]" into empty array [] using JSON.parse
  const [allUserIncomeRecords, setAllUserIncomeRecords] = useState<IIncomeRecord[]>(JSON.parse(localStorage.getItem("allUserIncomeRecords") || "[]"));

  const [allRecords, setAllRecords] = useState<ITransactionRecord[]>(JSON.parse(localStorage.getItem("allRecords") || "[]"));

  // Stores the current year.
  const year = new Date().getFullYear();

  // Create an array of objects, with one object for each month.
  // Each month's Income, Balance and Expense are initially set to 0.
  const rows= months.map((month) => ({
    month,
    Income: 0,
    Balance: 0,
    Expense: 0,
  }));

  // Loop through allRecords (income and expense record)
  allRecords.forEach((record: ITransactionRecord) => {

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
    if (category === "income"){
      row.Income += Number(record.amount);
    } 

    // If the record is an expense, add its amount to that month's total expense.
    if (category === "expense"){
      row.Expense += Number(record.amount);
    } 

    // balance = income - expense
    row.Balance = row.Income - row.Expense;
  });

  // Stores the selected income record (useful when edit button is clicked), null means no record is selected.
  const [selectedIncomeRecord, setSelectedIncomeRecord] = useState<IIncomeRecord | null>(null);

  const handleAddButton = () => {
    setIsAddClicked(true);
    setIsOverlayOpen(!isOverlayOpen);
    //if edit button is clicked, it stores selectedIncomeRecord, suppose, without making changes (editing) , user clicked on close button, and then clicked on add button, the previously stored selectedIncomeRecord should set to null to ensure no record is selected
    setSelectedIncomeRecord(null);
  };

  const handleUpdateButton = (index: number) => {
    setIsOverlayOpen(!isOverlayOpen);
    setIsAddClicked(false);

    //selectedItem : stores edited data for selected item, so it can be shown on "AddUpdateIncomeRecord" overlay
    const selectedItem : IIncomeRecord = {
      id: allUserIncomeRecords[index].id,
      category: "Income",
      title: allUserIncomeRecords[index].title,
      description: allUserIncomeRecords[index].description,
      amount: allUserIncomeRecords[index].amount,
      date: allUserIncomeRecords[index].date,
    };

    //updates react state using setSelectedIncomeRecord so UI can re-render selected item (selectedItem)
    setSelectedIncomeRecord(selectedItem);
  };

  //delete specific element from array and show it on income page
  function handleDeleteButton(index: number) {
    //the item which user want to delete , it's id is stored in "selectedId"
    const selectedId = allUserIncomeRecords[index].id;

    //Method 1 : item is deleted using splice method (bad practice, because it created problem while deleted the same record in "allTransactions" key)
    // allUserIncomeRecords.map((incomeRecord, index) => {
    //   if (incomeRecord.id == selectedId) {
    //     allUserIncomeRecords.splice(index, 1);
    //   }
    // });

    //Method 2 : filter method is used to filter out required elements, then the array is stored in updatedIncomeRecords, this helps to delete element with selectedId (reason for good practice : filter() creates a new array without modifying the original)
    const updatedIncomeRecords = allUserIncomeRecords.filter((incomeRecord) => {
     return incomeRecord.id !== selectedId;
    });

    //updates react state using setAllUserIncomeRecords so UI can re-render updated data (updatedIncomeRecords)
    setAllUserIncomeRecords(updatedIncomeRecords);

    //stringifies and saves updated array (updatedIncomeRecords) permanently in browser's localStorage key named "allUserIncomeRecords" until removed
    localStorage.setItem(
      "allUserIncomeRecords",
      JSON.stringify(updatedIncomeRecords),
    );

    //delete the same record from allRecords eventually
    const updatedRecords = allRecords.filter((record) => {
     return record.id !== selectedId;
    });

    //updates react state using setAllRecords so UI can re-render updated data (updatedIncomeRecords)
    setAllRecords(updatedRecords);

    //stringifies and saves updated array (updatedRecords) permanently in browser's localStorage key named "allRecords" until removed
    localStorage.setItem(
      "allRecords",
      JSON.stringify(updatedRecords),
    );
  }

  return (
    <div className="min-h-screen px-2 py-2 md:px-4 md:py-4 xl:px-6 xl:py-6 2xl:px-8 2xl:py-8">
      {/* check for data in allUserIncomeRecords, if it's empty, show NoIncomeRecord page else show Income page */}
      {allUserIncomeRecords.length === 0 ? (
        // Passes income records and their state update function to NoIncomeRecord component using props (Parent-to-Child communication)
        <NoIncomeRecord
          allRecords={allRecords}
          setAllRecords={setAllRecords}
          allUserIncomeRecords={allUserIncomeRecords}
          setAllUserIncomeRecords={setAllUserIncomeRecords}
        />
      ) : (
        <div className="flex flex-col text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 items-center">
          {/* All income records */}
          <div className="flex justify-between items-end font-bold text-blue-950 w-full">
            <h1 className="text-sm sm:text-xl">All Income Records</h1>

            <div className="flex gap-2">
              <button onClick={handleAddButton}>
                <img
                  src="src/assets/add.png"
                  alt="Add"
                  className="w-5 sm:w-6 md:w-7 lg:w-8 xl:w-9 2xl:w-10 rounded-full"
                />
              </button>

              <span className="flex text-center px-1.5 border-3 border-blue-900 rounded-full bg-blue-50">
                {allUserIncomeRecords.length} income records
              </span>
            </div>
          </div>

          <table className=" w-full text-sm sm:text-xl text-center border-3 border-blue-900 rounded-xl bg-blue-50">
            <thead>
              <tr className="border-3 border-blue-900">
                <th className="border-3 border-blue-900">Title</th>
                <th className="border-3 border-blue-900">Description</th>
                <th className="border-3 border-blue-900">Amount</th>
                <th className="border-3 border-blue-900">Date</th>
                <th className="border-3 border-blue-900">Action</th>
              </tr>
            </thead>

            <tbody>
              {allUserIncomeRecords.map((incomeRecord: IIncomeRecord, index: number) => {
                return (
                  <tr key={incomeRecord.id}>
                    <td className="border-3 border-blue-900">
                      {incomeRecord.title}
                    </td>
                    <td className="border-3 border-blue-900">
                      {incomeRecord.description}
                    </td>
                    <td className="border-3 border-blue-900">
                      <div className="flex justify-center items-center gap-1">
                        <span className="text-green-500 font-bold text-xl sm:text-2xl">+</span><span>₹ {Number(incomeRecord.amount).toLocaleString("en-IN")}</span>
                      </div>
                    </td>
                    <td className="border-3 border-blue-900">
                      {incomeRecord.date}
                    </td>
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
            Add Income Record
          </button>

          <div className="w-full border-2 border-blue-900 rounded-2xl bg-blue-50 p-2">
            <h2 className="text-center font-semibold text-blue-900">
              Income Record Report {year}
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
              ]}
              height={300}
            />
          </div>

        </div>
      )}

      {isOverlayOpen && (
        <div className="fixed bg-black/50 top-0 right-0 left-0 bottom-0">
          {/*Passes data and state setter functions to AddUpdateIncome through props (Parent-to-Child communication) */}
          <AddUpdateIncome
            isOverlayOpen={isOverlayOpen}
            setIsOverlayOpen={setIsOverlayOpen}
            isAddClicked={isAddClicked}
            allUserIncomeRecords={allUserIncomeRecords}
            setAllUserIncomeRecords={setAllUserIncomeRecords}
            selectedIncomeRecord={selectedIncomeRecord}
            allRecords={allRecords}
            setAllRecords={setAllRecords}
          />
        </div>
      )}
    </div>
  );
};

export default Income;