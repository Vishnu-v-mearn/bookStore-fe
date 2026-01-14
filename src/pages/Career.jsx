import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { toast } from "react-toastify";
import { getAllJobs,applyJob } from "../services/allApi";
import { Card } from "flowbite-react";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";

const Career = () => {
  const [jobData, setJobData] = useState([]);

  const [openModal, setOpenModal] = useState(false);

  const [applyData, setApplyData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    jobId: "",
    jobTitle: "",
    resume: "",
  });

  useEffect(() => {
    getJobData();
  }, []);

  const getJobData = async () => {
    try {
      let apiResponse = await getAllJobs();
      console.log(apiResponse);
      if (apiResponse.status == 200) {
        setJobData(apiResponse.data);
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while add jobs");
    }
  };

  const onAppyClick = async () => {
    try {
      let headers = {
        "Content-Type": "multipart/form-data",
      };

      let reqBody = new FormData();

      for (let key in applyData) {
        reqBody.append(key, applyData[key]);
      }

      let apiResponse = await applyJob(reqBody,headers)

      if(apiResponse.status==201){
        toast.success("Applied")
      }else{
        toast.error(apiResponse.response.data.message)
      }
      
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while applying job");
    }
  };

  return (
    <>
      <Header />

      {jobData?.length > 0 ? (
        <div>
          {jobData?.map((eachJob) => (
            <Card href="#" className="max-w-full bg-cyan-950 mx-30 my-10">
              <button
                onClick={() => {
                  setApplyData({
                    ...applyData,
                    jobId: eachJob.jobId,
                    jobTitle: eachJob.jobRole,
                  });
                  setOpenModal(true);
                }}
                className="bg-black text-cyan-500 w-25 cursor-pointer"
              >
                Apply Now
              </button>
              <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                Job Id : {eachJob.jobId} | Job Role : {eachJob.jobRole} | Salary
                : {eachJob.salary} | Experience : {eachJob.experience}
              </h5>
              <p className="font-normal text-gray-700 dark:text-cyan-400">
                {eachJob.jobDesc}
              </p>

              <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                Published Date : {eachJob.publishedDate} | Last Date :{" "}
                {eachJob.lastDate} | Salary : {eachJob.salary} | Experience :{" "}
                {eachJob.experience}
              </h5>
            </Card>
          ))}
        </div>
      ) : (
        <h1>No Jobs Added</h1>
      )}

      <Modal
        className="mx-65"
        show={openModal}
        onClose={() => setOpenModal(false)}
      >
        <ModalHeader className="bg-gray-600">Job Application</ModalHeader>
        <ModalBody className="bg-gray-500">
          <div className="space-y-6 flex mx-20 items-center gap-10">
            <div className="flex flex-col gap-2">
              <input
                onChange={(e) =>
                  setApplyData({ ...applyData, fullName: e.target.value })
                }
                value={applyData.fullName}
                type="text"
                placeholder="Full Name"
                className="bg-white p-2 rounded-2xl w-75"
              />

              <input
                onChange={(e) =>
                  setApplyData({ ...applyData, phoneNumber: e.target.value })
                }
                value={applyData.phoneNumber}
                type="text"
                placeholder="Phone Number"
                className="bg-white p-2 rounded-2xl w-75"
              />

              <input
                onChange={(e) =>
                  setApplyData({ ...applyData, email: e.target.value })
                }
                value={applyData.email}
                type="email"
                placeholder="Email"
                className="bg-white p-2 rounded-2xl w-75"
              />
            </div>

            <div>
              <label className="text-white" htmlFor="resume">
                Resume :{" "}
              </label>
              <input
                onChange={(e) =>
                  setApplyData({ ...applyData, resume: e.target.files[0] })
                }
                className="bg-black text-cyan-700 rounded-2xl w-55 cursor-pointer "
                type="file"
                name="resume"
                id=""
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter className="bg-gray-700">
          <Button
            className="bg-cyan-700 rounded-xl p-2 text-black ms-10"
            onClick={() => setOpenModal(false)}
          >
            Close
          </Button>
          <Button
            className="bg-green-600 rounded-xl p-2 text-black ms-10"
            onClick={onAppyClick}
          >
            Apply
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default Career;
