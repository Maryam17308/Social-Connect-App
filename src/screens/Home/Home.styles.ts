import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  headerContainer: {
    backgroundColor: '#FFF',
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 4,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dashboardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    alignItems: 'center',
    color: '#1A1A1A',
  },
  welcomeText: {
    fontSize: 14,
    color: '#0056FF',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  // Search Bar Styles
  searchBarContainer: {
    flexDirection: 'row',
    backgroundColor: '#F1F3F5',
    paddingVertical: 1,

    borderRadius: 15,
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 50,
  },
  // Home.styles.ts mein ye mazeed styles add karein
  userNameLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0056FF',
    marginTop: 2,
  },
  // Home.styles.ts mein ye add karein
  directoryQuickLink: {
    backgroundColor: '#EBF5FF',
    borderRadius: 20,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#D1E9FF',
  },
  adminBadge: {
    backgroundColor: '#FF3B3020',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 10,
  },
  adminBadgeText: {
    color: '#FF3B30',
    fontSize: 10,
    fontWeight: 'bold',
  },
  timeBadgeText: {
    color: '#007AFF',

    fontWeight: 'bold',
    fontSize: 12,
  },
  emptyContainer: {
    marginTop: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTextTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 15,
  },
  emptyTextSub: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    paddingHorizontal: 30,
  },
  directoryIconCircle: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  directoryMainText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003366',
  },
  directorySubText: {
    fontSize: 12,
    color: '#0056FF',
  },
  arrowIcon: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
    borderTopWidth: 0.5,
    borderTopColor: '#F0F0F0',
    paddingTop: 5,
  },
  // Home.styles.ts mein add karein
  profileCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E1F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#0056FF',
  },
  profileInitial: {
    color: '#0056FF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  // Baqi purani styles (fab, modernCard, headerContainer) waisi hi rahengi.

  searchInput: { flex: 1, fontSize: 16, color: '#333' },
  searchIcon: { fontSize: 18 },

  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    margin: 20,
    color: '#333',
  },

  modernCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 15,
    elevation: 2,
    overflow: 'hidden',
  },
  cardIndicator: { width: 5, backgroundColor: '#0056FF' },
  cardContent: { flex: 1, padding: 15 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  projectTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  timeBadge: {
    backgroundColor: '#E1F0FF',
    color: '#0056FF',
    paddingHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 'bold',
  },
  descriptionText: { color: '#666', fontSize: 14, marginTop: 5 },
  dateLabel: { fontSize: 11, color: '#AAA', marginTop: 10, textAlign: 'right' },

  fab: {
    position: 'absolute',
    bottom: 30,
    right: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0056FF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  fabIcon: { fontSize: 30, color: '#FFF' },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#999' },
});
