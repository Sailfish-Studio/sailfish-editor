import Bowser from 'bowser';

/**
 * Helper method to request full screen in the browser when on a tablet.
 */
export default function () {
    const browser = Bowser.getParser(window.navigator.userAgent);
    const browserName = browser.getBrowserName().toLowerCase();
    if (browser.getPlatformType() === 'tablet') {
        if ((browserName === 'webkit' || browserName === 'chrome') && document.documentElement.webkitRequestFullScreen) {
            document.documentElement.webkitRequestFullScreen();
        }
        if (browserName === 'firefox' && document.documentElement.mozRequestFullScreen) {
            document.documentElement.mozRequestFullScreen();
        }
    }
}
