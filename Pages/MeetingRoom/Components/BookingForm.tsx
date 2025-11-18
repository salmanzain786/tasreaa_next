const BookingForm = () => {
  return (
    <>
      <div className="mt-4 col-lg-10 col-12">
        <h2 className="display-6 fw-bold">Book Online.</h2>

        <div className="row g-3 mb-3">
          {/* Calendar field instead of select */}
          <div className="col">
            <input
              type="date"
              className="form-control fw-bold h-100" placeholder="Select Date"
            />
          </div>

          <div className="col">
            <select className="form-select fw-bold">
              <option selected>1</option>
              <option>2</option>
              <option>3</option>
              <option>4+</option>
            </select>
          </div>
        </div>

        <div className="mb-3">
          <select className="form-select fw-bold">
            <option selected>Select a room</option>
            <option>Conference Room A</option>
            <option>Meeting Room B</option>
            <option>Private Office</option>
          </select>
        </div>

        <div className="d-grid">
          <button
            type="submit"
            className="btn btn-success text-uppercase fw-bold py-2"
          >
            Book Online
          </button>
        </div>
      </div>
    </>
  )
}

export default BookingForm;
