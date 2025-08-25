import React from 'react';
import { EditorState } from 'draft-js';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';

const RichTextEditor: React.FC<{ onChange: (state: EditorState) => void; }> = ({ onChange }) => {
  const [editorState, setEditorState] = React.useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
    onChange(state);
  };

  return (
    <div className="p-4 border rounded">
      <Editor
        editorState={editorState}
        onEditorStateChange={handleEditorChange}
        toolbarClassName="toolbarClassName"
        wrapperClassName="wrapperClassName"
        editorClassName="editorClassName"
      />
    </div>
  );
};

export default RichTextEditor;
