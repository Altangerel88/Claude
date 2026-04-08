import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Golomt Bank',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF054DDC)),
        textTheme: GoogleFonts.manropeTextTheme(),
      ),
      home: const RetailScreen(),
    );
  }
}

class RetailScreen extends StatefulWidget {
  const RetailScreen({super.key});

  @override
  State<RetailScreen> createState() => _RetailScreenState();
}

class _RetailScreenState extends State<RetailScreen> {
  bool _showModal = true;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          // Background
          Container(
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [Color(0xFF054DDC), Color(0xFF0341B8)],
              ),
            ),
            child: SafeArea(
              child: Column(
                children: [
                  // Header
                  Padding(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 20,
                      vertical: 8,
                    ),
                    child: Row(
                      children: [
                        // Avatar
                        Container(
                          width: 40,
                          height: 40,
                          decoration: BoxDecoration(
                            color: Colors.white.withValues(alpha: 0.35),
                            borderRadius: BorderRadius.circular(25),
                          ),
                          child: const Icon(
                            Icons.person,
                            color: Colors.white,
                            size: 24,
                          ),
                        ),
                        const SizedBox(width: 16),
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'Өдрийн мэнд',
                              style: GoogleFonts.manrope(
                                color: Colors.white,
                                fontSize: 14,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                            Text(
                              'Ууртай Сумьяа',
                              style: GoogleFonts.manrope(
                                color: Colors.white,
                                fontSize: 16,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ],
                        ),
                        const Spacer(),
                        _headerIconButton(Icons.visibility_outlined),
                        const SizedBox(width: 8),
                        _headerIconButton(Icons.notifications_outlined),
                      ],
                    ),
                  ),
                  const SizedBox(height: 24),
                  // Tab buttons
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 20),
                    child: Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 16,
                            vertical: 12,
                          ),
                          decoration: BoxDecoration(
                            color: Colors.white,
                            borderRadius: BorderRadius.circular(28),
                          ),
                          child: Text(
                            'Үндсэн данс сонгох',
                            style: GoogleFonts.manrope(
                              color: const Color(0xFF054DDC),
                              fontSize: 14,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 16,
                            vertical: 12,
                          ),
                          decoration: BoxDecoration(
                            color: Colors.white.withValues(alpha: 0.2),
                            borderRadius: BorderRadius.circular(28),
                          ),
                          child: Text(
                            'Дансны жагсаалт',
                            style: GoogleFonts.manrope(
                              color: Colors.white,
                              fontSize: 14,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
          // White bottom sheet area
          Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            top: MediaQuery.of(context).size.height * 0.25,
            child: Container(
              decoration: const BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.only(
                  topLeft: Radius.circular(24),
                  topRight: Radius.circular(24),
                ),
              ),
              padding: const EdgeInsets.all(20),
              child: Column(
                children: [
                  // Quick action buttons
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                    children: [
                      _quickAction(Icons.swap_horiz, 'Гүйлгээний\nзагвар'),
                      _quickAction(Icons.credit_card, 'Карт'),
                      _quickAction(Icons.payment, 'Apple\nPay'),
                      _quickAction(Icons.handshake_outlined, 'Зээл'),
                    ],
                  ),
                  const SizedBox(height: 24),
                  // Banner
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 18),
                    decoration: BoxDecoration(
                      color: const Color(0xFFF2F2F2),
                      borderRadius: BorderRadius.circular(18),
                      boxShadow: [
                        BoxShadow(
                          color: Colors.black.withValues(alpha: 0.06),
                          blurRadius: 20,
                          spreadRadius: -10,
                        ),
                      ],
                    ),
                    child: Row(
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const SizedBox(height: 16),
                              Text(
                                'Байртай хадгаламжтай аян',
                                style: GoogleFonts.manrope(
                                  fontSize: 16,
                                  fontWeight: FontWeight.w600,
                                  color: const Color(0xFF242424),
                                ),
                              ),
                              const SizedBox(height: 8),
                              Text(
                                'Хугацаат хадгаламждаа нэмсэн 100,000₮ тутамдаа урамшууллын 1 эрх аваарай',
                                style: GoogleFonts.manrope(
                                  fontSize: 14,
                                  fontWeight: FontWeight.w500,
                                  color: const Color(0xFF58595B),
                                ),
                                maxLines: 2,
                                overflow: TextOverflow.ellipsis,
                              ),
                              const SizedBox(height: 16),
                            ],
                          ),
                        ),
                        Container(
                          width: 100,
                          height: 100,
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(12),
                            color: const Color(0xFFE8E8E8),
                          ),
                          child: const Icon(
                            Icons.savings_outlined,
                            size: 48,
                            color: Color(0xFF054DDC),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
          // Modal overlay
          if (_showModal) ...[
            GestureDetector(
              onTap: () => setState(() => _showModal = false),
              child: Container(
                color: const Color(0xFF0A0D12).withValues(alpha: 0.55),
              ),
            ),
            Center(
              child: AccountUpdateModal(
                onClose: () => setState(() => _showModal = false),
              ),
            ),
          ],
        ],
      ),
    );
  }

  Widget _headerIconButton(IconData icon) {
    return Container(
      width: 40,
      height: 40,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(25),
        border: Border.all(
          color: Colors.white.withValues(alpha: 0.6),
        ),
      ),
      child: Icon(icon, color: Colors.white, size: 24),
    );
  }

  Widget _quickAction(IconData icon, String label) {
    return Column(
      children: [
        Container(
          width: 44,
          height: 44,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(22),
            border: Border.all(color: const Color(0xFFE5E5E5)),
          ),
          child: Icon(icon, size: 20, color: const Color(0xFF242424)),
        ),
        const SizedBox(height: 12),
        Text(
          label,
          textAlign: TextAlign.center,
          style: GoogleFonts.manrope(
            fontSize: 14,
            fontWeight: FontWeight.w600,
            color: const Color(0xFF242424),
          ),
        ),
      ],
    );
  }
}

// ---------------------------------------------------------------------------
//  Account Update Modal — Feature Info style
// ---------------------------------------------------------------------------

class AccountUpdateModal extends StatelessWidget {
  final VoidCallback onClose;

  const AccountUpdateModal({super.key, required this.onClose});

  static const _primary = Color(0xFF0054A6);
  static const _primaryDark = Color(0xFF003E7A);
  static const _ink = Color(0xFF0F1417);
  static const _muted = Color(0xFF6B7480);
  static const _surface = Color(0xFFF5F7FA);
  static const _border = Color(0xFFE8ECF2);

  @override
  Widget build(BuildContext context) {
    final screenHeight = MediaQuery.of(context).size.height;
    final modalHeight = screenHeight * 0.82;

    return Container(
      width: MediaQuery.of(context).size.width - 32,
      height: modalHeight,
      decoration: BoxDecoration(
        color: _surface,
        borderRadius: BorderRadius.circular(28),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF0A0D12).withValues(alpha: 0.18),
            blurRadius: 40,
            offset: const Offset(0, 24),
            spreadRadius: -8,
          ),
          BoxShadow(
            color: const Color(0xFF0A0D12).withValues(alpha: 0.06),
            blurRadius: 12,
            offset: const Offset(0, 4),
            spreadRadius: -4,
          ),
        ],
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        children: [
          // Top bar with drag handle + close button
          _TopBar(onClose: onClose),
          // Scrollable content
          Expanded(
            child: SingleChildScrollView(
              padding: const EdgeInsets.fromLTRB(20, 8, 20, 16),
              physics: const BouncingScrollPhysics(),
              child: Column(
                children: [
                  // Hero icon with layered gradient rings
                  const _HeroIcon(),
                  const SizedBox(height: 20),
                  // Chip badge
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 5,
                    ),
                    decoration: BoxDecoration(
                      color: _primary.withValues(alpha: 0.08),
                      borderRadius: BorderRadius.circular(9999),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Container(
                          width: 6,
                          height: 6,
                          decoration: const BoxDecoration(
                            color: _primary,
                            shape: BoxShape.circle,
                          ),
                        ),
                        const SizedBox(width: 6),
                        Text(
                          'СИСТЕМИЙН МЭДЭГДЭЛ',
                          style: GoogleFonts.manrope(
                            fontSize: 10,
                            fontWeight: FontWeight.w800,
                            color: _primary,
                            letterSpacing: 0.8,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  // Title
                  Text(
                    'Дансны дугаарын\nшинэчлэлийн тухай',
                    textAlign: TextAlign.center,
                    style: GoogleFonts.manrope(
                      fontSize: 22,
                      fontWeight: FontWeight.w800,
                      color: _ink,
                      height: 1.2,
                      letterSpacing: -0.5,
                    ),
                  ),
                  const SizedBox(height: 10),
                  // Description
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 8),
                    child: Text(
                      'Банкны систем шинэчлэгдсэнтэй холбоотойгоор таны дансны дугаар өөрчлөгдлөө. Та шинэ дугаараа шалгаж, мэдээллээ шинэчилнэ үү.',
                      textAlign: TextAlign.center,
                      style: GoogleFonts.manrope(
                        fontSize: 13,
                        fontWeight: FontWeight.w500,
                        color: _muted,
                        height: 1.5,
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),

                  // Харилцах данс section
                  _sectionHeader('Харилцах данс', 2),
                  const SizedBox(height: 12),
                  _accountCard(
                    title: 'ХАРИЛЦАХ ДАНС',
                    icon: Icons.account_balance_wallet_outlined,
                    oldNumber: '5016 2847',
                    newNumber: '4009 9905 77',
                    iban: 'MN 4500 0404 0099 0577',
                    isPrimary: true,
                  ),
                  const SizedBox(height: 10),
                  _accountCard(
                    title: 'ХАРИЛЦАХ ДАНС',
                    icon: Icons.account_balance_wallet_outlined,
                    oldNumber: '5016 8091',
                    newNumber: '4009 9902 37',
                    iban: 'MN 4500 0404 0099 0237',
                  ),
                  const SizedBox(height: 22),

                  // Хугацаатай хадгаламжийн данс section
                  _sectionHeader('Хугацаатай хадгаламжийн данс', 1),
                  const SizedBox(height: 12),
                  _accountCard(
                    title: 'ОНЛАЙН ХУГАЦААТАЙ ХАДГАЛАМЖ 24 САР /MNT',
                    icon: Icons.lock_clock_outlined,
                    oldNumber: '5231 4067',
                    newNumber: '4009 9905 77',
                    iban: 'MN 4500 0404 0099 0577',
                  ),
                  const SizedBox(height: 22),

                  // Хугацаагүй хадгаламжийн данс section
                  _sectionHeader('Хугацаагүй хадгаламжийн данс', 4),
                  const SizedBox(height: 12),
                  _accountCard(
                    title: 'ХУГАЦААГҮЙ ХАДГАЛАМЖИЙН ДАНС',
                    icon: Icons.savings_outlined,
                    oldNumber: '5189 3742',
                    newNumber: '4009 9905 77',
                    iban: 'MN 4500 0404 0099 0577',
                  ),
                  const SizedBox(height: 10),
                  _accountCard(
                    title: 'ХУГАЦААГҮЙ ХАДГАЛАМЖИЙН ДАНС',
                    icon: Icons.savings_outlined,
                    oldNumber: '5189 6218',
                    newNumber: '4009 9908 14',
                    iban: 'MN 4500 0404 0099 0814',
                  ),
                  const SizedBox(height: 10),
                  _accountCard(
                    title: 'ХУГАЦААГҮЙ ХАДГАЛАМЖИЙН ДАНС',
                    icon: Icons.savings_outlined,
                    oldNumber: '5203 5593',
                    newNumber: '4009 9912 56',
                    iban: 'MN 4500 0404 0099 1256',
                  ),
                  const SizedBox(height: 10),
                  _accountCard(
                    title: 'ХУГАЦААГҮЙ ХАДГАЛАМЖИЙН ДАНС',
                    icon: Icons.savings_outlined,
                    oldNumber: '5203 7841',
                    newNumber: '4009 9917 03',
                    iban: 'MN 4500 0404 0099 1703',
                  ),
                  const SizedBox(height: 32),
                ],
              ),
            ),
          ),
          // Fixed bottom CTA with gradient fade
          Container(
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [
                  _surface.withValues(alpha: 0),
                  _surface,
                  _surface,
                ],
                stops: const [0.0, 0.35, 1.0],
              ),
            ),
            padding: const EdgeInsets.fromLTRB(20, 32, 20, 22),
            child: Container(
              width: double.infinity,
              height: 54,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(16),
                gradient: const LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [_primary, _primaryDark],
                ),
                boxShadow: [
                  BoxShadow(
                    color: _primary.withValues(alpha: 0.32),
                    blurRadius: 20,
                    offset: const Offset(0, 10),
                    spreadRadius: -4,
                  ),
                ],
              ),
              child: Material(
                color: Colors.transparent,
                child: InkWell(
                  onTap: onClose,
                  borderRadius: BorderRadius.circular(16),
                  child: Center(
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text(
                          'Ойлголоо',
                          style: GoogleFonts.manrope(
                            fontSize: 15,
                            fontWeight: FontWeight.w700,
                            color: Colors.white,
                            letterSpacing: 0.1,
                          ),
                        ),
                        const SizedBox(width: 8),
                        const Icon(
                          Icons.check_circle_outline,
                          color: Colors.white,
                          size: 18,
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _sectionHeader(String title, int count) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 4),
      child: Row(
        children: [
          Expanded(
            child: Text(
              title,
              style: GoogleFonts.manrope(
                fontSize: 15,
                fontWeight: FontWeight.w700,
                color: _ink,
                letterSpacing: -0.2,
              ),
            ),
          ),
          Container(
            padding: const EdgeInsets.symmetric(
              horizontal: 8,
              vertical: 3,
            ),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(9999),
              border: Border.all(color: _border),
            ),
            child: Text(
              '$count ДАНС',
              style: GoogleFonts.manrope(
                fontSize: 10,
                fontWeight: FontWeight.w800,
                color: _muted,
                letterSpacing: 0.5,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _accountCard({
    required String title,
    required IconData icon,
    required String oldNumber,
    required String newNumber,
    required String iban,
    bool isPrimary = false,
  }) {
    return Container(
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(22),
        border: Border.all(
          color: isPrimary
              ? _primary.withValues(alpha: 0.2)
              : _border,
          width: 1,
        ),
        boxShadow: isPrimary
            ? [
                BoxShadow(
                  color: _primary.withValues(alpha: 0.08),
                  blurRadius: 16,
                  offset: const Offset(0, 6),
                  spreadRadius: -4,
                ),
              ]
            : [
                BoxShadow(
                  color: const Color(0xFF0A0D12).withValues(alpha: 0.03),
                  blurRadius: 8,
                  offset: const Offset(0, 2),
                  spreadRadius: -2,
                ),
              ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Title row with icon + badge
          Row(
            children: [
              Container(
                width: 32,
                height: 32,
                decoration: BoxDecoration(
                  color: _primary.withValues(alpha: 0.08),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Icon(icon, size: 18, color: _primary),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  title,
                  style: GoogleFonts.manrope(
                    fontSize: 11,
                    fontWeight: FontWeight.w800,
                    color: _ink,
                    letterSpacing: 0.5,
                    height: 1.3,
                  ),
                ),
              ),
              if (isPrimary) ...[
                const SizedBox(width: 8),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 9,
                    vertical: 4,
                  ),
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                      colors: [_primary, _primaryDark],
                    ),
                    borderRadius: BorderRadius.circular(9999),
                    boxShadow: [
                      BoxShadow(
                        color: _primary.withValues(alpha: 0.28),
                        blurRadius: 8,
                        offset: const Offset(0, 3),
                        spreadRadius: -2,
                      ),
                    ],
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(
                        Icons.star_rounded,
                        color: Colors.white,
                        size: 11,
                      ),
                      const SizedBox(width: 3),
                      Text(
                        'ҮНДСЭН',
                        style: GoogleFonts.manrope(
                          fontSize: 9,
                          fontWeight: FontWeight.w800,
                          color: Colors.white,
                          letterSpacing: 0.5,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ],
          ),
          const SizedBox(height: 16),
          // Old -> New number row with divider in middle
          Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              // Old number
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'ХУУЧИН',
                      style: GoogleFonts.manrope(
                        fontSize: 10,
                        fontWeight: FontWeight.w800,
                        color: _muted,
                        letterSpacing: 0.5,
                      ),
                    ),
                    const SizedBox(height: 6),
                    Text(
                      oldNumber,
                      style: GoogleFonts.manrope(
                        fontSize: 16,
                        fontWeight: FontWeight.w700,
                        color: _muted,
                        decoration: TextDecoration.lineThrough,
                        decorationThickness: 1.5,
                      ),
                    ),
                  ],
                ),
              ),
              // Arrow indicator
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: _primary.withValues(alpha: 0.08),
                  shape: BoxShape.circle,
                ),
                child: const Icon(
                  Icons.arrow_forward_rounded,
                  color: _primary,
                  size: 18,
                ),
              ),
              // New number
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Container(
                          width: 6,
                          height: 6,
                          decoration: const BoxDecoration(
                            color: _primary,
                            shape: BoxShape.circle,
                          ),
                        ),
                        const SizedBox(width: 5),
                        Text(
                          'ШИНЭ',
                          style: GoogleFonts.manrope(
                            fontSize: 10,
                            fontWeight: FontWeight.w800,
                            color: _primary,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 6),
                    Text(
                      newNumber,
                      style: GoogleFonts.manrope(
                        fontSize: 16,
                        fontWeight: FontWeight.w800,
                        color: _ink,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),
          // IBAN pill
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 11),
            decoration: BoxDecoration(
              color: _surface,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: _border),
            ),
            child: Row(
              children: [
                Text(
                  'IBAN',
                  style: GoogleFonts.manrope(
                    fontSize: 10,
                    fontWeight: FontWeight.w800,
                    color: _muted,
                    letterSpacing: 0.5,
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    iban,
                    style: GoogleFonts.manrope(
                      fontSize: 13,
                      fontWeight: FontWeight.w700,
                      color: _ink,
                      letterSpacing: 0.2,
                    ),
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
                const SizedBox(width: 8),
                Icon(
                  Icons.copy_rounded,
                  size: 15,
                  color: _primary.withValues(alpha: 0.8),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// ---------------------------------------------------------------------------
//  Sub-components
// ---------------------------------------------------------------------------

class _TopBar extends StatelessWidget {
  final VoidCallback onClose;

  const _TopBar({required this.onClose});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 12, 12, 0),
      child: Stack(
        alignment: Alignment.center,
        children: [
          // Drag handle
          Container(
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: const Color(0xFFDDE2E9),
              borderRadius: BorderRadius.circular(9999),
            ),
          ),
          // Close button
          Align(
            alignment: Alignment.centerRight,
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                onTap: onClose,
                borderRadius: BorderRadius.circular(9999),
                child: Container(
                  width: 32,
                  height: 32,
                  decoration: BoxDecoration(
                    color: Colors.white,
                    shape: BoxShape.circle,
                    border: Border.all(
                      color: const Color(0xFFE8ECF2),
                    ),
                  ),
                  child: const Icon(
                    Icons.close_rounded,
                    size: 16,
                    color: Color(0xFF6B7480),
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _HeroIcon extends StatelessWidget {
  const _HeroIcon();

  static const _primary = Color(0xFF0054A6);

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 92,
      height: 92,
      child: Stack(
        alignment: Alignment.center,
        children: [
          // Outer soft ring
          Container(
            width: 92,
            height: 92,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: _primary.withValues(alpha: 0.05),
            ),
          ),
          // Mid ring
          Container(
            width: 72,
            height: 72,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: _primary.withValues(alpha: 0.10),
            ),
          ),
          // Inner gradient circle
          Container(
            width: 56,
            height: 56,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              gradient: const LinearGradient(
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
                colors: [_primary, Color(0xFF003E7A)],
              ),
              boxShadow: [
                BoxShadow(
                  color: _primary.withValues(alpha: 0.35),
                  blurRadius: 20,
                  offset: const Offset(0, 10),
                  spreadRadius: -4,
                ),
              ],
            ),
            child: const Icon(
              Icons.autorenew_rounded,
              size: 30,
              color: Colors.white,
            ),
          ),
        ],
      ),
    );
  }
}
