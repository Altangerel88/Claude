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
                color: const Color(0xFF242424).withValues(alpha: 0.6),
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

class AccountUpdateModal extends StatelessWidget {
  final VoidCallback onClose;

  const AccountUpdateModal({super.key, required this.onClose});

  @override
  Widget build(BuildContext context) {
    final screenHeight = MediaQuery.of(context).size.height;
    final modalHeight = screenHeight * 0.78;

    return Container(
      width: MediaQuery.of(context).size.width - 48,
      height: modalHeight,
      decoration: BoxDecoration(
        color: const Color(0xFFF7F7F7),
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF0A0D12).withValues(alpha: 0.1),
            blurRadius: 24,
            offset: const Offset(0, 20),
            spreadRadius: -4,
          ),
          BoxShadow(
            color: const Color(0xFF0A0D12).withValues(alpha: 0.04),
            blurRadius: 8,
            offset: const Offset(0, 8),
            spreadRadius: -4,
          ),
        ],
      ),
      child: Column(
        children: [
          // Scrollable content
          Expanded(
            child: SingleChildScrollView(
              padding: const EdgeInsets.fromLTRB(24, 24, 24, 16),
              child: Column(
                children: [
                  // Info icon
                  Container(
                    width: 52,
                    height: 52,
                    decoration: BoxDecoration(
                      color: const Color(0xFFE8F3FD),
                      borderRadius: BorderRadius.circular(28),
                    ),
                    child: const Icon(
                      Icons.info_outline,
                      size: 32,
                      color: Color(0xFF0054A6),
                    ),
                  ),
                  const SizedBox(height: 24),
                  // Title
                  Text(
                    'Дансны дугаарын шинэчлэлийн тухай',
                    textAlign: TextAlign.center,
                    style: GoogleFonts.manrope(
                      fontSize: 18,
                      fontWeight: FontWeight.w700,
                      color: const Color(0xFF242424),
                    ),
                  ),
                  const SizedBox(height: 12),
                  // Description
                  Text(
                    'Банкны систем шинэчлэгдсэнтэй холбоотойгоор таны дансны дугаар өөрчлөгдлөө. Та шинэ дугаараа шалгаж, мэдээллээ шинэчилнэ үү.',
                    textAlign: TextAlign.center,
                    style: GoogleFonts.manrope(
                      fontSize: 12,
                      fontWeight: FontWeight.w400,
                      color: const Color(0xFF75808A),
                    ),
                  ),
                  const SizedBox(height: 24),

                  // Харилцах данс section
                  _sectionHeader('Харилцах данс'),
                  const SizedBox(height: 16),
                  _accountCard(
                    title: 'ХАРИЛЦАХ ДАНС',
                    oldNumber: '5016 2847',
                    newNumber: '4009 9905 77',
                    iban: 'MN 4500 0404 0099 0577',
                    isPrimary: true,
                  ),
                  const SizedBox(height: 12),
                  _accountCard(
                    title: 'ХАРИЛЦАХ ДАНС',
                    oldNumber: '5016 8091',
                    newNumber: '4009 9902 37',
                    iban: 'MN 4500 0404 0099 0237',
                  ),
                  const SizedBox(height: 24),

                  // Хугацаатай хадгаламжийн данс section
                  _sectionHeader('Хугацаатай хадгаламжийн данс'),
                  const SizedBox(height: 16),
                  _accountCard(
                    title: 'ОНЛАЙН ХУГАЦААТАЙ ХАДГАЛАМЖ 24 САР /MNT',
                    oldNumber: '5231 4067',
                    newNumber: '4009 9905 77',
                    iban: 'MN 4500 0404 0099 0577',
                  ),
                  const SizedBox(height: 24),

                  // Хугацаагүй хадгаламжийн данс section
                  _sectionHeader('Хугацаагүй хадгаламжийн данс'),
                  const SizedBox(height: 16),
                  _accountCard(
                    title: 'ХУГАЦААГҮЙ ХАДГАЛАМЖИЙН ДАНС',
                    oldNumber: '5189 3742',
                    newNumber: '4009 9905 77',
                    iban: 'MN 4500 0404 0099 0577',
                  ),
                  const SizedBox(height: 12),
                  _accountCard(
                    title: 'ХУГАЦААГҮЙ ХАДГАЛАМЖИЙН ДАНС',
                    oldNumber: '5189 6218',
                    newNumber: '4009 9908 14',
                    iban: 'MN 4500 0404 0099 0814',
                  ),
                  const SizedBox(height: 12),
                  _accountCard(
                    title: 'ХУГАЦААГҮЙ ХАДГАЛАМЖИЙН ДАНС',
                    oldNumber: '5203 5593',
                    newNumber: '4009 9912 56',
                    iban: 'MN 4500 0404 0099 1256',
                  ),
                  const SizedBox(height: 12),
                  _accountCard(
                    title: 'ХУГАЦААГҮЙ ХАДГАЛАМЖИЙН ДАНС',
                    oldNumber: '5203 7841',
                    newNumber: '4009 9917 03',
                    iban: 'MN 4500 0404 0099 1703',
                  ),
                  const SizedBox(height: 24),
                ],
              ),
            ),
          ),
          // Fixed bottom button with gradient fade
          Container(
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [
                  const Color(0xFFF7F7F7).withValues(alpha: 0),
                  const Color(0xFFF7F7F7),
                ],
                stops: const [0.0, 0.4],
              ),
            ),
            padding: const EdgeInsets.fromLTRB(24, 40, 24, 24),
            child: SizedBox(
              width: double.infinity,
              height: 48,
              child: ElevatedButton(
                onPressed: onClose,
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF0054A6),
                  foregroundColor: Colors.white,
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12),
                  ),
                  elevation: 1,
                ),
                child: Text(
                  'Ойлголоо',
                  style: GoogleFonts.manrope(
                    fontSize: 14,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _sectionHeader(String title) {
    return Align(
      alignment: Alignment.centerLeft,
      child: Text(
        title,
        style: GoogleFonts.manrope(
          fontSize: 16,
          fontWeight: FontWeight.w700,
          color: const Color(0xFF75808A),
          letterSpacing: -0.24,
        ),
      ),
    );
  }

  Widget _accountCard({
    required String title,
    required String oldNumber,
    required String newNumber,
    required String iban,
    bool isPrimary = false,
  }) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(24),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Title row
          Row(
            children: [
              Expanded(
                child: Text(
                  title,
                  style: GoogleFonts.manrope(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    color: const Color(0xFF242424),
                    letterSpacing: 0.6,
                  ),
                ),
              ),
              if (isPrimary)
                Container(
                  width: 85,
                  padding: const EdgeInsets.symmetric(
                    horizontal: 8,
                    vertical: 2,
                  ),
                  decoration: BoxDecoration(
                    color: const Color(0xFFE8F3FD),
                    borderRadius: BorderRadius.circular(9999),
                  ),
                  child: Text(
                    'ҮНДСЭН ДАНС',
                    style: GoogleFonts.manrope(
                      fontSize: 10,
                      fontWeight: FontWeight.w700,
                      color: const Color(0xFF0054A6),
                      letterSpacing: -0.5,
                    ),
                  ),
                ),
            ],
          ),
          const SizedBox(height: 16),
          // Old -> New number row
          Row(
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
                        fontWeight: FontWeight.w700,
                        color: const Color(0xFF75808A),
                        letterSpacing: -0.5,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Opacity(
                      opacity: 0.6,
                      child: Text(
                        oldNumber,
                        style: GoogleFonts.manrope(
                          fontSize: 16,
                          fontWeight: FontWeight.w600,
                          color: const Color(0xFF75808A),
                          decoration: TextDecoration.lineThrough,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              // Arrow
              Container(
                width: 41,
                height: 41,
                alignment: Alignment.center,
                child: const Icon(
                  Icons.arrow_forward,
                  color: Color(0xFF0054A6),
                  size: 20,
                ),
              ),
              // New number
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Text(
                      'ШИНЭ',
                      style: GoogleFonts.manrope(
                        fontSize: 10,
                        fontWeight: FontWeight.w700,
                        color: const Color(0xFF0054A6),
                        letterSpacing: -0.5,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      newNumber,
                      style: GoogleFonts.manrope(
                        fontSize: 16,
                        fontWeight: FontWeight.w700,
                        color: const Color(0xFF0054A6),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          // IBAN
          Center(
            child: Text(
              'Шинэ IBAN: $iban',
              style: GoogleFonts.manrope(
                fontSize: 14,
                fontWeight: FontWeight.w600,
                color: const Color(0xFF242424),
              ),
              overflow: TextOverflow.ellipsis,
            ),
          ),
        ],
      ),
    );
  }
}
