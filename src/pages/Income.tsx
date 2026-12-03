import { useState } from "react";
import AddUpdateIncome from "../components/AddUpdateIncome";

const Income = () => {

  const [isOverlayOpen, setIsOverlayOpen] = useState<boolean>(false);
  const [isAddClicked, setIsAddClicked] = useState<boolean>(false);

  const [allUserIncomeRecords, setAllUserIncomeRecords] = useState<any[]>(JSON.parse(localStorage.getItem("allUserIncomeRecords")|| "[]"));

  const [selectedIncomeRecord, setSelectedIncomeRecord] = useState<any>(
    isAddClicked? (null) : (0),
  );

  const handleAddButton = () => {
    setIsAddClicked(true);
    setIsOverlayOpen(!isOverlayOpen);
    

    // const newIncomeRecord = {
    //   id: uuidv4(),
    //   title: title,
    //   // description: allUserIncomeRecords.description,
    //   // amount: allUserIncomeRecords.amount,
    //   // date: allUserIncomeRecords.date,

      
    // };

    // console.log(allUserIncomeRecords[0].title);
    // const updatedIncomeRecords = [...allUserIncomeRecords];

    // updatedIncomeRecords.push(newIncomeRecord);
    
    // setAllUserIncomeRecords(updatedIncomeRecords);

    // localStorage.setItem(
    //   "allUserIncomeRecords", JSON.stringify(updatedIncomeRecords),
    // );
  }

  const handleUpdateButton = (index: number) => {
    setIsOverlayOpen(!isOverlayOpen);
    setIsAddClicked(false);

    const selectedItem = {
      id: allUserIncomeRecords[index].id,
      title: allUserIncomeRecords[index].title,
      description: allUserIncomeRecords[index].description,
      amount: allUserIncomeRecords[index].amount,
      date: allUserIncomeRecords[index].date,
    }

    // const updatedSelectedItem = {...selectedItem, newSelectedItem}

    setSelectedIncomeRecord(selectedItem);
  }

  function handleDeleteButton(index: number) {

    //deleted specific element from array and show it on income page
    const selectedId = allUserIncomeRecords[index].id;

    allUserIncomeRecords.map((incomeRecord, index)=>{

      if(incomeRecord.id == selectedId){
        allUserIncomeRecords.splice(index, 1);
      }
      // console.log(incomeRecord.id)
    })

    const updatedIncomeRecords = [...allUserIncomeRecords]
    setAllUserIncomeRecords(updatedIncomeRecords);
    console.log("array after filter",updatedIncomeRecords);

    localStorage.setItem("allUserIncomeRecords", JSON.stringify(allUserIncomeRecords))
    
  }

  return (
    <div className="h-screen px-2 py-2 md:px-4 md:py-4 xl:px-6 xl:py-6 2xl:px-8 2xl:py-8">
      <div className="flex flex-col text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 items-center">
        {/* All income records */}
        <div className="flex justify-between items-end font-bold text-blue-950 w-full">
          <h2 className="text-sm sm:text-xl">All Income Records</h2>

          <div className="flex gap-2">
            <button onClick={handleAddButton}>
                <img
                src="src/assets/add.png"
                alt="Add"
                className="w-5 sm:w-6 md:w-7 lg:w-8 xl:w-9 2xl:w-10 rounded-full"
              />
              
            </button>

            <span className="px-1.5 border-3 border-blue-900 rounded-full bg-blue-50">{allUserIncomeRecords.length} income records</span>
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
            {allUserIncomeRecords.map((incomeRecord: any, index:number) => {
              return (
                <tr key={incomeRecord.id}>
                <td className="border-3 border-blue-900">{incomeRecord.title}</td>
                <td className="border-3 border-blue-900">{incomeRecord.description}</td>
                <td className="border-3 border-blue-900">{incomeRecord.amount}</td>
                <td className="border-3 border-blue-900">{incomeRecord.date}</td>
                <td className="border-3 border-blue-900">
                <div className="flex justify-evenly">
                  <button onClick={()=>handleUpdateButton(index)} className="flex  gap-1 rounded-xl px-1 my-1 bg-blue-100 border-2 border-blue-600 text-blue-600">
                    Edit
                  </button>
                  <button onClick={() => handleDeleteButton(index)} className="rounded-xl px-1 my-1 bg-red-100 border-2 border-red-600 text-red-600">
                    Delete
                  </button>
                </div>
              </td>
              </tr>
              )
              
            })
            }
          </tbody>
        </table>

          <button onClick={handleAddButton} className="w-fit flex gap-1.5 px-3 py-1 border-3 border-blue-900 rounded-full bg-blue-50 font-bold text-blue-950">
            <img
              src="src/assets/plus.png"
              alt="Add"
              className="w-5 sm:w-6 md:w-7 lg:w-8 xl:w-9 2xl:w-10 rounded-full"
            />
            Add Income Record
          </button>
      </div>

      {isOverlayOpen && (
        <div className="fixed bg-black/50 top-0 right-0 left-0 bottom-0">
          <AddUpdateIncome isOverlayOpen={isOverlayOpen} setIsOverlayOpen={setIsOverlayOpen} isAddClicked={isAddClicked} allUserIncomeRecords={allUserIncomeRecords} setAllUserIncomeRecords={setAllUserIncomeRecords} selectedIncomeRecord={selectedIncomeRecord}/>
        </div>
      )}

    </div>
  );
};

export default Income;
