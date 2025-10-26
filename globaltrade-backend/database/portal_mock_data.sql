-- Note: This script assumes the user you created has an ID of 1.

-- Insert Invoices
INSERT INTO `invoices` (`user_id`, `invoice_number`, `invoice_date`, `amount`, `status`) VALUES
(1, 'INV-2025-091', '2025-09-15', 25000.00, 'Paid'),
(1, 'INV-2025-092', '2025-09-18', 12500.00, 'Paid'),
(1, 'INV-2025-093', '2025-09-22', 4800.00, 'Pending'),
(1, 'INV-2025-085', '2025-08-30', 50250.00, 'Overdue');

-- Insert a Shipment
INSERT INTO `shipments` (`user_id`, `shipment_number`, `destination`, `status`) VALUES
(1, 'GT789123', 'New York, USA', 'In Transit');

-- Get the ID of the shipment we just inserted
SET @shipment1_id = LAST_INSERT_ID();

-- Insert timeline events for the first shipment
INSERT INTO `shipment_events` (`shipment_id`, `title`, `event_date`, `is_active`, `sort_order`) VALUES
(@shipment1_id, 'Delivered', NULL, false, 5),
(@shipment1_id, 'Out for Delivery', NULL, false, 4),
(@shipment1_id, 'In Transit to Destination', '2025-09-25', true, 3),
(@shipment1_id, 'Shipment Departed Origin', '2025-09-22', true, 2),
(@shipment1_id, 'Order Confirmed', '2025-09-20', true, 1);

-- Insert another Shipment
INSERT INTO `shipments` (`user_id`, `shipment_number`, `destination`, `status`) VALUES
(1, 'GT546876', 'Hamburg, Germany', 'Customs Clearance');

-- Get the ID of the second shipment
SET @shipment2_id = LAST_INSERT_ID();

-- Insert timeline events for the second shipment
INSERT INTO `shipment_events` (`shipment_id`, `title`, `event_date`, `is_active`, `sort_order`) VALUES
(1, 'Shipment Created', '2025-09-10', true, 1),
(1, 'In Transit', '2025-09-12', false, 2),
(1, 'Customs Clearance', NULL, false, 3),
(1, 'Delivered', NULL, false, 4),
(2, 'Shipment Created', '2025-09-15', false, 1),
(2, 'In Transit', '2025-09-18', true, 2),
(2, 'Customs Clearance', NULL, false, 3),
(2, 'Delivered', NULL, false, 4);

-- Mock Data for Quotation Requests
-- Assumes a user with id=1 exists
INSERT INTO `quotation_requests` (`user_id`, `product_name`, `quantity`, `destination`, `specifications`, `status`) VALUES
(1, 'Industrial Grade Copper Wiring', '1000 meters', 'Rotterdam, Netherlands', 'Must be 99.9% pure copper, 5mm gauge.', 'Processed'),
(1, 'Heavy Duty Construction Steel Beams', '50 units', 'Dubai, UAE', 'Standard I-beam, 20-foot length.', 'Pending');
