export default function Transform() {
  return (
    <div>
      <h1 className="text-3xl font-bold">transform</h1>

      <br />

      {/* button active transform */}
      <button className='bg-blue-500 text-white py-1 px-4 rounded-full active:scale-97 transition-transform duration-150'>
        Click me
      </button>
    </div>
  );
}
