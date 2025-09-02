import React from "react";

export default function ReactQuill() {
  return (
    <div>
      {/* <ReactQuill
        value={value}
        // onChange={setterFunction}
        onChange={(content, _delta, _source, editor) => {
          const plainText = editor.getText().trim();
          const isEmpty = plainText === "" || content.trim() === "<p><br></p>";
          setterFunction(isEmpty ? "" : content);
        }}
        modules={modules}
        className={`max-h-full ${className}`}
      /> */}
    </div>
  );
}
