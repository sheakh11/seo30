// Toolizy System Test Script
// This script tests the basic functionality of the tool system

function runSystemTest() {
    console.log('🧪 Starting Toolizy System Test...');
    
    const results = {
        tests: [],
        passed: 0,
        failed: 0
    };
    
    // Test 1: Check if interfaceManager exists
    try {
        if (window.interfaceManager) {
            results.tests.push({ name: 'InterfaceManager', status: 'PASS', message: 'Advanced interface manager loaded successfully' });
            results.passed++;
        } else {
            results.tests.push({ name: 'InterfaceManager', status: 'FAIL', message: 'InterfaceManager not found in window' });
            results.failed++;
        }
    } catch (error) {
        results.tests.push({ name: 'InterfaceManager', status: 'ERROR', message: error.message });
        results.failed++;
    }
    
    // Test 2: Check if openTool function exists
    try {
        if (typeof window.openTool === 'function') {
            results.tests.push({ name: 'openTool Function', status: 'PASS', message: 'openTool function is available globally' });
            results.passed++;
        } else {
            results.tests.push({ name: 'openTool Function', status: 'FAIL', message: 'openTool function not found' });
            results.failed++;
        }
    } catch (error) {
        results.tests.push({ name: 'openTool Function', status: 'ERROR', message: error.message });
        results.failed++;
    }
    
    // Test 3: Check if closeAllModals function exists
    try {
        if (typeof window.closeAllModals === 'function') {
            results.tests.push({ name: 'closeAllModals Function', status: 'PASS', message: 'closeAllModals function is available' });
            results.passed++;
        } else {
            results.tests.push({ name: 'closeAllModals Function', status: 'FAIL', message: 'closeAllModals function not found' });
            results.failed++;
        }
    } catch (error) {
        results.tests.push({ name: 'closeAllModals Function', status: 'ERROR', message: error.message });
        results.failed++;
    }
    
    // Test 4: Check if advanced-interface methods exist
    try {
        if (window.interfaceManager && typeof window.interfaceManager.openAdvancedInterface === 'function') {
            results.tests.push({ name: 'openAdvancedInterface Method', status: 'PASS', message: 'openAdvancedInterface method exists' });
            results.passed++;
        } else {
            results.tests.push({ name: 'openAdvancedInterface Method', status: 'FAIL', message: 'openAdvancedInterface method not found' });
            results.failed++;
        }
    } catch (error) {
        results.tests.push({ name: 'openAdvancedInterface Method', status: 'ERROR', message: error.message });
        results.failed++;
    }
    
    // Test 5: Check if closeAllModals method exists in interfaceManager
    try {
        if (window.interfaceManager && typeof window.interfaceManager.closeAllModals === 'function') {
            results.tests.push({ name: 'interfaceManager.closeAllModals', status: 'PASS', message: 'closeAllModals method exists in interfaceManager' });
            results.passed++;
        } else {
            results.tests.push({ name: 'interfaceManager.closeAllModals', status: 'FAIL', message: 'closeAllModals method not found in interfaceManager' });
            results.failed++;
        }
    } catch (error) {
        results.tests.push({ name: 'interfaceManager.closeAllModals', status: 'ERROR', message: error.message });
        results.failed++;
    }
    
    // Display results
    console.log('\n📊 TEST RESULTS:');
    console.log(`Passed: ${results.passed}/${results.tests.length}`);
    console.log(`Failed: ${results.failed}/${results.tests.length}`);
    
    results.tests.forEach(test => {
        const icon = test.status === 'PASS' ? '✅' : test.status === 'FAIL' ? '❌' : '⚠️';
        console.log(`${icon} ${test.name}: ${test.message}`);
    });
    
    return results;
}

// Test opening a tool
function testOpenTool(toolId = 'image-compressor') {
    console.log(`🔧 Testing tool opening: ${toolId}`);
    
    try {
        if (window.interfaceManager) {
            console.log('✅ InterfaceManager found');
            console.log('🔄 Attempting to open tool...');
            
            window.interfaceManager.openAdvancedInterface(toolId);
            
            setTimeout(() => {
                const modals = document.querySelectorAll('.advanced-modal');
                if (modals.length > 0) {
                    console.log('✅ Modal created successfully!');
                    console.log(`📝 Modal HTML length: ${modals[0].innerHTML.length} characters`);
                    
                    // Check for key elements
                    const modal = modals[0];
                    const hasHeader = modal.querySelector('.advanced-modal-header');
                    const hasBody = modal.querySelector('.advanced-modal-body');
                    const hasCloseBtn = modal.querySelector('.modal-close-btn');
                    
                    console.log('📋 Modal Elements Check:');
                    console.log(`   Header: ${hasHeader ? '✅' : '❌'}`);
                    console.log(`   Body: ${hasBody ? '✅' : '❌'}`);
                    console.log(`   Close Button: ${hasCloseBtn ? '✅' : '❌'}`);
                    
                } else {
                    console.log('❌ No modal found after opening tool');
                }
            }, 500);
            
        } else {
            console.log('❌ InterfaceManager not found');
        }
    } catch (error) {
        console.error('❌ Error testing tool opening:', error);
    }
}

// Test closing modals
function testCloseModals() {
    console.log('🔧 Testing close modals...');
    
    try {
        if (window.interfaceManager) {
            window.interfaceManager.closeAllModals();
            
            setTimeout(() => {
                const modals = document.querySelectorAll('.advanced-modal');
                if (modals.length === 0) {
                    console.log('✅ All modals closed successfully');
                } else {
                    console.log(`❌ Still ${modals.length} modals remaining`);
                }
            }, 300);
        } else {
            console.log('❌ InterfaceManager not found');
        }
    } catch (error) {
        console.error('❌ Error testing close modals:', error);
    }
}

// Make test functions globally available
window.ToolizyTests = {
    runSystemTest,
    testOpenTool,
    testCloseModals
};

// Auto-run basic test when loaded
if (typeof window !== 'undefined') {
    window.addEventListener('load', () => {
        setTimeout(() => {
            console.log('🚀 Auto-running Toolizy system test...');
            runSystemTest();
        }, 1000);
    });
}