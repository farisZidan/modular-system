import 'package:flutter/material.dart';

import '../shared/theme.dart';

class ControlCard extends StatelessWidget {
  final bool isLightOn;
  final int brightness;
  final ValueChanged<bool> onChanged;
  const ControlCard({
    super.key,
    required this.isLightOn,
    required this.brightness,
    required this.onChanged,
  });
  @override
  Widget build(BuildContext context) {
    final Color accentColor = isLightOn ? AppColors.warning : Colors.grey;
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: isLightOn ? const Color(0xFFFFFBEB) : Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border(left: BorderSide(color: accentColor, width: 8)),
        boxShadow: const [
          BoxShadow(
            color: Color(0x0D000000),
            blurRadius: 8,
            offset: Offset(0, 2),
          ),
        ],
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              Icon(
                isLightOn ? Icons.lightbulb : Icons.lightbulb_outline,
                size: 36,
                color: accentColor, // Kuning (tech-warning) saat ON, Abu-abu saat OFF
              ),
              const SizedBox(width: 14),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'SMART HOME CONTROLLER',
                    style: TextStyle(
                      fontSize: 10,

                      fontWeight: FontWeight.bold,
                      letterSpacing: 1.2,
                      color: Colors.black54,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    isLightOn ? 'Lampu: MENYALA' : 'Lampu: MATI',

                    style: const TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w900,
                      color: AppColors.textDark,
                    ),
                  ),
                  Text(
                    'Brightness: ${isLightOn ? "$brightness%" : "0%"}',
                    style: const TextStyle(fontSize: 12, color: Colors.black54),
                  ),
                ],
              ),
            ],
          ),
          Switch(
            value: isLightOn,
            activeColor: AppColors.warning,
            onChanged: onChanged,
          ),
        ],
      ),
    );
  }
}
