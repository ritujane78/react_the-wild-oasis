import { useState } from "react";
import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import CreateCabinForm from "./CreateCabinForm";

function AddCabin() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setIsModalOpen(true)}>
        Add New Cabin
      </Button>
      {isModalOpen && <Modal onClose={() => setIsModalOpen(false)}><CreateCabinForm onClose={() => setIsModalOpen(false)} /></Modal>}
    </>
  );
}

export default AddCabin;
