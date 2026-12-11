// Expected inventory from the demo homepage HTML retrieved on 9 November 2026.
// Keeping an explicit baseline detects missing links, not just hidden ones.
export const demoGroups = [
  { heading: 'First Step', links: ['Tabs', 'Slider', 'ToolTip', 'AlertBox', 'DialogBox', 'ProgressBar'] },
  { heading: 'Second Step', links: ['Frames', 'Windows', 'Accordion', 'DropDown', 'AutoComplete', 'SelectElements'] },
  { heading: 'Third Step', links: ['Sorting', 'Spinner', 'Toolbar', 'DatePicker', 'DragAndDrop', 'DraggableBox'] },
  { heading: 'Last Step', links: ['SamplePage', 'AngularJS Site', 'Content Mangement', 'E-CommerceSite', 'PhotographySite'] },
] as const;
