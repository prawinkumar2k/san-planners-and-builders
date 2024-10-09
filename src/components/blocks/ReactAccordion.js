import React, { useState } from 'react';

const MenuAccordion = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [expandedSubMenuIndex, setExpandedSubMenuIndex] = useState(null);
  const [expandedSubSubMenuIndex, setExpandedSubSubMenuIndex] = useState(null); // New state for sub-sub-menu

  console.log(expandedIndex, expandedSubMenuIndex, expandedSubSubMenuIndex)

  const menuItems = [
    {
      title: 'Home',
      path: '/',
      icon: 'home',
    },
    {
      title: 'Services',
      subMenu: [
        {
          title: 'Blueprint Approvals',
          subMenu: [
            { title: 'Building Plan Approval', path: '/about' },
            { title: 'Online Blueprint', path: '/about' },
            { title: 'Building & Industry Layout', path: '/about' },
          ],
        },
        {
          title: 'DTCP Layouts & Approvals',
          subMenu: [
            { title: 'DTCP Layout Plan Approval', path: '/about' },
            { title: 'DTCP Unapproved Layout Plan Approval', path: '/about' },
          ],
        },
        {
          title: 'Designs',
          subMenu: [
            {
              title: '3D Design',
              subMenu: [
                { title: 'Architectural Design', path: '/about' },
                { title: '3D Elevation Design & Walkthrough', path: '/about' },
                { title: 'Interior', path: '/about' },
                { title: 'Exterior', path: '/about' },
              ],
            },
            {
              title: '2D Design',
              subMenu: [
                { title: 'Vastu Plan', path: '/about' },
                { title: 'Plumbing and Electrical Design', path: '/about' },
              ],
            },
          ],
        },
        { title: 'Structural Design' },
        {
          title: 'Construction',
          subMenu: [
            { title: 'Project Management', path: '/about' },
            { title: 'Construction Consulting', path: '/about' },
            { title: 'Consultations', path: '/about' },
          ],
        },
        {
          title: 'Estimating & Costing',
          subMenu: [
            { title: 'Building Valuation', path: '/about' },
            { title: 'Bank Estimations', path: '/about' },
          ],
        },
        {
          title: 'Document',
          subMenu: [
            { title: 'Online EC, SRO EC (Encumbrance Certificate)', path: '/about' },
            { title: 'Topo Sketch (Topographical Sketch)', path: '/about' },
            { title: 'Patta Name Transfer', path: '/about' },
            { title: 'SRO Deed Copy', path: '/about' },
            { title: 'Non-Encumbrance Certificate (NEC)', path: '/about' },
          ],
        },
        {
          title: 'FMB',
          subMenu: [
            { title: 'Land Subdivision', path: '/about' },
            { title: 'Land Surveying', path: '/about' },
            { title: 'Surveyor Map - FMB (Field Measurement Book)', path: '/about' },
            { title: 'Survey Plan', path: '/about' },
          ],
        },
      ],
      icon: 'linked_services',
    },
    {
      title: 'About Us',
      path: '/about',
      icon: 'source_environment',
    },
    {
      title: 'Projects',
      path: '/projects',
      icon: 'view_comfy_alt',
    },
    {
      title: 'Career',
      path: '/career',
      icon: 'work',
    },
    {
      title: 'Contact Us',
      path: '/contact',
      icon: 'contacts_product',
    },
  ];

  const handleToggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
    setExpandedSubMenuIndex(null); // Reset sub-menu index
    setExpandedSubSubMenuIndex(null); // Reset sub-sub-menu index
  };

  const handleSubMenuToggle = (index) => {
    setExpandedSubMenuIndex(expandedSubMenuIndex === index ? null : index);
    setExpandedSubSubMenuIndex(null); // Reset sub-sub-menu index
  };

  const handleSubSubMenuToggle = (index) => {
    setExpandedSubSubMenuIndex(expandedSubSubMenuIndex === index ? null : index);
  };

  const renderMenuItems = (items, parentIndex = null) => {
    return items.map((item, index) => {
      const currentIndex = parentIndex !== null ? `${parentIndex}-${index}` : index; // Create unique index for nested items
      return (
        <div key={currentIndex} className="accordion-item">
          <div
            className="p-2 m-1 fs-5 service-menu accordion-header"
            role="button"
            onClick={() => item.subMenu ? handleToggle(currentIndex) : null} // Toggle only if item has subMenu
          >
            <span className="d-flex align-items-center">
              {item.icon && (
                <span className="material-symbols-outlined fs-1 me-2">{item.icon}</span>
              )}
              {item.title}
              {item.subMenu && (
                <span className="material-symbols-outlined ms-auto">
                  {expandedIndex === currentIndex ? 'arrow_drop_up' : 'arrow_drop_down'}
                </span>
              )}
            </span>
          </div>
          {expandedIndex === currentIndex && item.subMenu && (
            <div className="accordion-content">
              {item.subMenu.map((subItem, subIndex) => (
                <div key={`${currentIndex}-${subIndex}`}>
                  <div
                    className="p-2 m-1 fs-6 sub-menu"
                    role="button"
                    onClick={() => handleSubMenuToggle(`${currentIndex}-${subIndex}`)} // Toggle sub-menu
                  >
                    {subItem.title}
                    {subItem.subMenu && (
                      <span className="material-symbols-outlined ms-auto">
                        {expandedSubMenuIndex === `${currentIndex}-${subIndex}` ? 'arrow_drop_up' : 'arrow_drop_down'}
                      </span>
                    )}
                  </div>
                  {expandedSubMenuIndex === `${currentIndex}-${subIndex}` && subItem.subMenu && (
                    <div className="sub-accordion-content">
                      {subItem.subMenu.map((subSubItem, subSubIndex) => (
                        <div key={`${currentIndex}-${subIndex}-${subSubIndex}`}>
                          <div
                            className="p-2 m-1 fs-6 sub-sub-menu"
                            role="button"
                            onClick={() => handleSubSubMenuToggle(`${currentIndex}-${subIndex}-${subSubIndex}`)} // Toggle sub-sub-menu
                          >
                            {subSubItem.title}
                            {expandedSubSubMenuIndex === `${currentIndex}-${subIndex}-${subSubIndex}` && (
                              <span className="material-symbols-outlined ms-auto">
                                {expandedSubSubMenuIndex === `${currentIndex}-${subIndex}-${subSubIndex}` ? 'arrow_drop_up' : 'arrow_drop_down'}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="accordion">
      {renderMenuItems(menuItems)}
    </div>
  );
};

export default MenuAccordion;
