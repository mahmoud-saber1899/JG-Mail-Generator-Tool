// Available attributes from Excel headers
// Available attributes from Excel headers
const availableAttributes = [];

// Default selected attributes with their header texts
const defaultSelectedAttributes = {};

// Format attribute name to display text
function formatAttributeName(attr) {
  return attr.charAt(0).toUpperCase() + attr.slice(1).replace(/_/g, " ");
}

// Initialize the attributes list
function initAttributes() {
  const attributesList = document.getElementById("attributes-list");
  attributesList.innerHTML = "";

  availableAttributes.forEach((attr) => {
    const attributeItem = document.createElement("div");
    attributeItem.className = "attribute-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `attr-${attr}`;
    checkbox.value = attr;
    checkbox.checked = defaultSelectedAttributes[attr]
      ? defaultSelectedAttributes[attr].selected
      : false;

    const label = document.createElement("label");
    label.htmlFor = `attr-${attr}`;
    label.textContent = attr;

    const headerInput = document.createElement("input");
    headerInput.type = "text";
    headerInput.className = "header-text-input";
    headerInput.placeholder = "Header text";
    headerInput.value = defaultSelectedAttributes[attr]
      ? defaultSelectedAttributes[attr].headerText
      : formatAttributeName(attr);

    // Only show header input if attribute is selected
    headerInput.style.display = checkbox.checked ? "inline-block" : "none";

    // Toggle header input visibility when checkbox changes
    checkbox.addEventListener("change", function () {
      headerInput.style.display = this.checked ? "inline-block" : "none";
      updatePreview();
    });

    // Update preview when header text changes
    headerInput.addEventListener("input", updatePreview);

    attributeItem.appendChild(checkbox);
    attributeItem.appendChild(label);
    attributeItem.appendChild(headerInput);
    attributesList.appendChild(attributeItem);
  });
}

// Get selected attributes with their header texts
function getSelectedAttributes() {
  const attributes = [];
  const checkboxes = document.querySelectorAll(
    '#attributes-list input[type="checkbox"]'
  );

  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      const attr = checkbox.value;
      const headerInput =
        checkbox.parentNode.querySelector(".header-text-input");
      const headerText = headerInput.value || formatAttributeName(attr);

      attributes.push({
        name: attr,
        headerText: headerText,
      });
    }
  });

  return attributes;
}

// Add new column
function addNewColumn() {
  const nameInput = document.getElementById("new-attr-name");
  const headerInput = document.getElementById("new-attr-header");

  const name = nameInput.value.trim();
  const header = headerInput.value.trim();

  if (!name) {
    alert("Please enter an attribute name");
    return;
  }

  if (!header) {
    alert("Please enter header text");
    return;
  }

  // Check if already exists
  const existingCheckbox = document.getElementById(`attr-${name}`);
  if (existingCheckbox) {
    alert("This attribute already exists");
    return;
  }

  const attributesList = document.getElementById("attributes-list");

  const attributeItem = document.createElement("div");
  attributeItem.className = "attribute-item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = `attr-${name}`;
  checkbox.value = name;
  checkbox.checked = true;

  const label = document.createElement("label");
  label.htmlFor = `attr-${name}`;
  label.textContent = name;

  const headerTextInput = document.createElement("input");
  headerTextInput.type = "text";
  headerTextInput.className = "header-text-input";
  headerTextInput.placeholder = "Header text";
  headerTextInput.value = header;
  headerTextInput.style.display = "inline-block";

  // Toggle header input visibility when checkbox changes
  checkbox.addEventListener("change", function () {
    headerTextInput.style.display = this.checked ? "inline-block" : "none";
    updatePreview();
  });

  // Update preview when header text changes
  headerTextInput.addEventListener("input", updatePreview);

  attributeItem.appendChild(checkbox);
  attributeItem.appendChild(label);
  attributeItem.appendChild(headerTextInput);
  attributesList.appendChild(attributeItem);

  // Clear inputs
  nameInput.value = "";
  headerInput.value = "";

  updatePreview();
}

// Generate the template
function generateTemplate() {
  const collectionName = document.getElementById("collection-name").value;
  const headerTitle = document.getElementById("header-title").value;
  const bodyTitle = document.getElementById("body-title").value;
  const introText = document.getElementById("intro-text").value;
  const noProductsText = document.getElementById("no-products-text").value;
  const closingText = document.getElementById("closing-text").value;
  const selectedAttributes = getSelectedAttributes();

  // Calculate column width
  const colWidth = Math.floor(100 / selectedAttributes.length);

  // Generate table headers
  let tableHeaders = "";
  selectedAttributes.forEach((attr) => {
    tableHeaders += `
                    <th width="${colWidth}%" style="padding: 15px; text-align: left; background-color: #f9f9f9; border-bottom: 2px solid #e0e0e0; font-weight: 600; border-radius: 6px 6px 0 0;">
                        ${attr.headerText}
                    </th>`;
  });

  // Generate table rows
  let tableRows = "";
  selectedAttributes.forEach((attr) => {
    tableRows += `
                    <td width="${colWidth}%" style="padding: 12px 15px; border-bottom: 1px solid #f0f0f0;">
                        {{ product.${attr.name} }}
                    </td>`;
  });

  // Build the template
  const template = `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Catalog</title>
    <style>
        @media only screen and (max-width: 600px) {
            .container-table {
                width: 100% !important;
                border-radius: 0 !important;
            }
            .product-table, .product-table td, .product-table th {
                display: block;
                width: 100% !important;
            }
            .product-table th {
                border-radius: 0 !important;
            }
            .product-table tr {
                margin-bottom: 15px;
                display: block;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                padding: 10px;
            }
        }
    </style>
</head>

<body style="margin: 0; padding: 20px; font-family: 'Segoe UI', Arial, sans-serif; background-color: #f7f7f7;">
    <!-- Main container -->
    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 0 auto;">
        <tr>
            <td>
                <!-- Email container -->
                <table width="100%" border="0" cellspacing="0" cellpadding="0" class="container-table"
                    style="background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); overflow: hidden;">
                    <!-- Header -->
                    <tr>
                        <td bgcolor="#f68b1e" style="padding: 25px; text-align: center; color: white; border-radius: 12px 12px 0 0;">
                            <h1 style="margin: 0; font-size: 26px; font-weight: 600; color: #ffffff;">${headerTitle}</h1>
                        </td>
                    </tr>

                    <!-- Body content -->
                    <tr>
                        <td style="padding: 25px;">
                            <h2 style="margin: 0 0 15px 0; font-size: 20px; color: #333; font-weight: 600;">${bodyTitle}</h2>
                            <p style="margin: 0 0 20px 0; color: #666; line-height: 1.5;">${introText}</p>

                            {% if ProductSet.${collectionName} %}
                            <!-- Product table -->
                            <table width="100%" border="0" cellspacing="0" cellpadding="0" class="product-table"
                                style="border-collapse: separate; border-spacing: 0; margin: 25px 0; border-radius: 8px; overflow: hidden;">
                                <tr>
                                    ${tableHeaders}
                                </tr>

                                {% for product in ProductSet.${collectionName} %}
                                <tr style="background-color: #f9f9f9;">
                                    ${tableRows}
                                </tr>
                                {% endfor %}
                            </table>
                            {% else %}
                            <div style="margin: 25px 0; padding: 20px; background-color: #f9f9f9; border-radius: 8px; text-align: center;">
                                <p style="margin: 0; color: #666;">${noProductsText}</p>
                            </div>
                            {% endif %}

                            <p style="margin: 25px 0 0 0; color: #666; line-height: 1.5;">${closingText}</p>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="padding: 20px; text-align: center; background-color: #f9f9f9; border-radius: 0 0 12px 12px;">
                            
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>`;

  return template;
}

// Update preview
function updatePreview() {
  const template = generateTemplate();
  document.getElementById("preview").innerHTML = template;
}

// Show generated code
function showGeneratedCode() {
  const collectionName = document.getElementById("collection-name").value.trim();
  if (!collectionName) {
    alert("Please enter a Recommendation Name.");
    document.getElementById("collection-name").focus();
    return;
  }

  const template = generateTemplate();
  document.getElementById("generated-code").textContent = template;

  // Copy to clipboard
  navigator.clipboard.writeText(template).then(() => {
    showNotification();
  });
}

// Show notification
function showNotification() {
  const notification = document.getElementById("notification");
  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 3000);
}

// Reset to default
// Reset to default
function resetToDefault() {
  document.getElementById("collection-name").value = "";
  document.getElementById("header-title").value = "";
  document.getElementById("body-title").value = "";
  document.getElementById("intro-text").value = "";
  document.getElementById("no-products-text").value = "";
  document.getElementById("closing-text").value = "";

  // Reset attributes
  document.getElementById("attributes-list").innerHTML = "";

  updatePreview();
}

// Initialize the application
function init() {
  initAttributes();
  updatePreview();

  // Event listeners
  document
    .getElementById("preview-btn")
    .addEventListener("click", updatePreview);
  document
    .getElementById("generate-btn")
    .addEventListener("click", showGeneratedCode);
  document
    .getElementById("reset-btn")
    .addEventListener("click", resetToDefault);
  document
    .getElementById("add-column-btn")
    .addEventListener("click", addNewColumn);

  // Update preview when any input changes
  document.querySelectorAll("input, textarea").forEach((element) => {
    if (element.type !== "checkbox") {
      element.addEventListener("input", updatePreview);
    }
  });

  // Update preview when attributes change
  document
    .getElementById("attributes-list")
    .addEventListener("change", updatePreview);
}

// Start the application when DOM is loaded
document.addEventListener("DOMContentLoaded", init);
