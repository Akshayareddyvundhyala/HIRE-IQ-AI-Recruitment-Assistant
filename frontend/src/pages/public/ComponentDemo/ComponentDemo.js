import { useState } from 'react';
import { 
  Button, 
  Card, 
  Input, 
  Badge, 
  Modal, 
  Loader, 
  EmptyState, 
  Toast,
  Dropdown,
  ProgressBar,
  Pagination,
  Alert,
  Breadcrumb
} from '../../../components/common/UI';
import './ComponentDemo.css';

function ComponentDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [dropdownValue, setDropdownValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const dropdownOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Components', path: '/demo' },
    { label: 'Demo' }
  ];

  return (
    <div className="component-demo-page">
      <div className="demo-container">
        <h1 className="demo-title">UI Component Library</h1>
        <p className="demo-subtitle">Reusable components with consistent styling</p>

        {/* Breadcrumb */}
        <Card title="Breadcrumb">
          <Breadcrumb items={breadcrumbItems} />
        </Card>

        {/* Buttons */}
        <Card title="Buttons" subtitle="Various button variants and sizes">
          <div className="demo-section">
            <h4>Variants</h4>
            <div className="demo-row">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="success">Success</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="warning">Warning</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            
            <h4>Sizes</h4>
            <div className="demo-row">
              <Button size="small">Small</Button>
              <Button size="medium">Medium</Button>
              <Button size="large">Large</Button>
            </div>

            <h4>With Icons</h4>
            <div className="demo-row">
              <Button icon="📁">Save</Button>
              <Button icon="🗑️" variant="danger">Delete</Button>
              <Button icon="✓" variant="success">Confirm</Button>
            </div>

            <h4>States</h4>
            <div className="demo-row">
              <Button disabled>Disabled</Button>
              <Button fullWidth>Full Width</Button>
            </div>
          </div>
        </Card>

        {/* Badges */}
        <Card title="Badges" subtitle="Status indicators and labels">
          <div className="demo-section">
            <div className="demo-row">
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="secondary">Secondary</Badge>
            </div>
            
            <h4>Sizes</h4>
            <div className="demo-row">
              <Badge size="small">Small</Badge>
              <Badge size="medium">Medium</Badge>
              <Badge size="large">Large</Badge>
            </div>

            <h4>Rounded</h4>
            <div className="demo-row">
              <Badge rounded>5</Badge>
              <Badge rounded variant="success">12</Badge>
              <Badge rounded variant="danger">99+</Badge>
            </div>
          </div>
        </Card>

        {/* Inputs */}
        <Card title="Input Fields" subtitle="Form input components">
          <div className="demo-section">
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              icon="🔒"
            />
            
            <Input
              label="With Error"
              placeholder="This field has an error"
              error="This field is required"
            />
            
            <Input
              label="Disabled"
              placeholder="Disabled input"
              disabled
            />
          </div>
        </Card>

        {/* Dropdown */}
        <Card title="Dropdown" subtitle="Select from options">
          <div className="demo-section">
            <Dropdown
              label="Select an option"
              options={dropdownOptions}
              value={dropdownValue}
              onChange={setDropdownValue}
              placeholder="Choose..."
            />
          </div>
        </Card>

        {/* Alerts */}
        <Card title="Alerts" subtitle="Notification messages">
          <div className="demo-section">
            <Alert 
              type="success" 
              title="Success!" 
              message="Your changes have been saved successfully."
              dismissible
            />
            <Alert 
              type="error" 
              title="Error" 
              message="Something went wrong. Please try again."
            />
            <Alert 
              type="warning" 
              message="Please review your information before proceeding."
            />
            <Alert 
              type="info" 
              message="This is an informational message for your reference."
            />
          </div>
        </Card>

        {/* Progress Bars */}
        <Card title="Progress Bars" subtitle="Visual progress indicators">
          <div className="demo-section">
            <ProgressBar value={25} variant="primary" />
            <ProgressBar value={50} variant="success" />
            <ProgressBar value={75} variant="warning" />
            <ProgressBar value={100} variant="danger" />
            
            <h4>Sizes</h4>
            <ProgressBar value={60} size="small" />
            <ProgressBar value={60} size="medium" />
            <ProgressBar value={60} size="large" />
          </div>
        </Card>

        {/* Loaders */}
        <Card title="Loaders" subtitle="Loading spinners">
          <div className="demo-section">
            <div className="demo-row">
              <Loader size="small" />
              <Loader size="medium" />
              <Loader size="large" />
            </div>
          </div>
        </Card>

        {/* Pagination */}
        <Card title="Pagination" subtitle="Navigate through pages">
          <div className="demo-section">
            <Pagination
              currentPage={currentPage}
              totalPages={10}
              onPageChange={setCurrentPage}
            />
          </div>
        </Card>

        {/* Modal & Toast */}
        <Card title="Modal & Toast" subtitle="Overlay components">
          <div className="demo-section">
            <div className="demo-row">
              <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
              <Button variant="secondary" onClick={() => setShowToast(true)}>
                Show Toast
              </Button>
            </div>
          </div>
        </Card>

        {/* Empty State */}
        <Card title="Empty State" subtitle="When there's no data">
          <EmptyState
            icon="📭"
            title="No Data Available"
            message="There are no items to display at this time."
            action={<Button>Add New Item</Button>}
          />
        </Card>

        {/* Modal Component */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Example Modal"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsModalOpen(false)}>
                Confirm
              </Button>
            </>
          }
        >
          <p>This is a modal dialog with customizable content. You can add any content here.</p>
          <p>Click outside or press the close button to dismiss.</p>
        </Modal>

        {/* Toast Component */}
        <Toast
          message="This is a toast notification!"
          type="success"
          isVisible={showToast}
          onClose={() => setShowToast(false)}
          duration={3000}
        />
      </div>
    </div>
  );
}

export default ComponentDemo;
