const enFirstRun = {
  'firstRun.acknowledgement.disclaimer':
    'It is important to clarify that Shoko is an anime cataloging program and not a standalone streaming service. Therefore, it requires access to physical files for playback. Additionally, Shoko does not offer any services for obtaining or downloading anime series.',
  'firstRun.acknowledgement.joinPrefix':
    'We are constantly seeking talented individuals to join our team! If you believe you have the skills and expertise to contribute, we invite you to come and chat with us on',
  'firstRun.acknowledgement.joinSuffix': '.',
  'firstRun.acknowledgement.license':
    'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.',
  'firstRun.anidbAccount.accountMiddle':
    'to create one. Please note that, due to limitations with AniDB\'s API, your password must consist of only',
  'firstRun.anidbAccount.accountPrefix':
    'An AniDB account is required to use Shoko. If you don\'t already have an account,',
  'firstRun.anidbAccount.accountSuffix':
    'characters. Using any other characters will result in a ban when you attempt to log in.',
  'firstRun.anidbAccount.alphanumeric': 'alphanumeric',
  'firstRun.anidbAccount.clickHere': 'Click Here',
  'firstRun.anidbAccount.description':
    'Shoko utilizes AniDB to compare file hashes with its vast database, enabling a quick identification and addition of series to your collection. Additionally, AniDB provides supplementary information about series and episodes, enhancing your user experience.',
  'firstRun.anidbAccount.testFailed': 'Failed to log in!',
  'firstRun.anidbAccount.testSuccess': 'AniDB Test Successful!',
  'firstRun.anidbAccount.title': 'Adding Your AniDB Account',
  'firstRun.dataCollection.assurance':
    'We want to assure our users that we take data privacy seriously and only collect non-identifiable information to improve Shoko, meaning that we don\'t collect any personal information that could be used to identify you. We\'re not interested in knowing the specific titles in your collection or the content you watch. Our sole objective is to improve Shoko, and the data we collect will help us achieve this goal.',
  'firstRun.dataCollection.introPrefix':
    'Shoko is an open-source project that is developed by volunteers during their free time. In order to improve Shoko more effectively, we have implemented',
  'firstRun.dataCollection.introSuffix':
    ', which is a third-party service that helps track errors and monitor performance.',
  'firstRun.dataCollection.privacy':
    'We understand that data privacy is a significant concern for many people. Therefore, we want to be transparent about the data we collect to allay any fears. The information we gather pertains to how Shoko is used, such as error messages and performance metrics. This data allows us to swiftly identify and resolve issues and prioritize improvements to make the software more stable and user-friendly.',
  'firstRun.documentation': 'Documentation',
  'firstRun.finish': 'Finish',
  'firstRun.getHelpOnDiscord': 'Get Help on Discord',
  'firstRun.localAccount.createSuccess': 'Account Creation Successful!',
  'firstRun.localAccount.description':
    'To use Shoko, you will need to create an account. This account will allow Shoko to manage links to all supported metadata sites, enabling the synchronization of watch states and collection statuses.',
  'firstRun.localAccount.title': 'Creating Your Account',
  'firstRun.managedFolders.add': 'Add Managed Folder',
  'firstRun.managedFolders.current': 'Current Managed Folders',
  'firstRun.managedFolders.deleteSuccess': 'Managed folder deleted!',
  'firstRun.managedFolders.description':
    'For Shoko to function correctly, at least one managed folder is required. However, you can add as many import folders as you desire. It\'s important to note that you can only select one folder to be the designated drop destination.',
  'firstRun.managedFolders.empty': 'No Managed Folders Added',
  'firstRun.managedFolders.flagDestination': 'Destination',
  'firstRun.managedFolders.flagSource': 'Source',
  'firstRun.managedFolders.flagWatch': 'Watch',
  'firstRun.metadataSources.description':
    'Shoko gets the metadata for the series in your collection from AniDB and from the sources its plugins add. We highly recommend that you review the settings for each source and configure them to meet your preferences.',
  'firstRun.metadataSources.recentlyImported': 'Recently Imported',
  'firstRun.metadataSources.tab.description':
    'The sources Shoko gets information and images from besides AniDB. Everything here is saved with Next, except each provider\'s own settings, which are saved with their own button.',
  'firstRun.metadataSources.tab.searchOptions': 'Search Options',
  'firstRun.metadataSources.tabMetadata': 'Metadata',
  'firstRun.pageTitle': 'First Run > {{step}} | Shoko',
  'firstRun.password': 'Password',
  'firstRun.plugins.description':
    'Plugins add metadata sources, release providers and other features to Shoko. This step is optional: you can install plugins now, before the server is started for the first time, or later from the settings.',
  'firstRun.plugins.restartNotice':
    'Plugins installed, updated, enabled or disabled here only take effect once the server is restarted. Your setup so far is kept.',
  'firstRun.startServer.description':
    'On this page you can try and start the server, startup progress will be reported below. After the startup and database creation process is complete you will be able to setup managed folders.',
  'firstRun.startServer.notStarted': 'Not Started!',
  'firstRun.startServer.started': 'Started!',
  'firstRun.startServer.failedTitle': 'The server failed to start.',
  'firstRun.startServer.failedDescription':
    'If a plugin is the cause, you can disable, update or uninstall it under Manage Plugins. The status page shows the full message and lets you restart the server once the problem is fixed.',
  'firstRun.startServer.serverStatus': 'Server Status',
  'firstRun.startServer.managePlugins': 'Manage Plugins',
  'firstRun.step.acknowledgement': 'Acknowledgement',
  'firstRun.step.anidbAccount': 'AniDB Account',
  'firstRun.step.dataCollection': 'Data Collection',
  'firstRun.step.localAccount': 'Local Account',
  'firstRun.step.managedFolders': 'Managed Folders',
  'firstRun.step.metadataSources': 'Metadata Sources',
  'firstRun.step.plugins': 'Plugins',
  'firstRun.step.startServer': 'Start Server',
  'firstRun.username': 'Username',
} as const;

export type FirstRunKey = keyof typeof enFirstRun;

export default enFirstRun;
