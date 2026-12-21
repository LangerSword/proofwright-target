import { describe, expect, it } from 'vitest';
import { kmToMiles, milesToKm, formatDistance } from '../src/units/distance';
import { kgToPounds, poundsToKg, formatWeight } from '../src/units/weight';
import { cmToInches, inchesToCm, formatLength } from '../src/units/length';
import { kphToMph, mphToKph, formatSpeed } from '../src/units/speed';
import { kpaToPsi, psiToKpa, formatPressure } from '../src/units/pressure';
import { joulesToCalories, caloriesToJoules, formatEnergy } from '../src/units/energy';
import { celsiusToFahrenheit, fahrenheitToCelsius, formatTemperature } from '../src/units/temperature';
import { lPer100ToMpg, mpgToLPer100, formatFuel } from '../src/units/fuel';
import { degreesToRadians, radiansToDegrees, formatAngle } from '../src/units/angle';
import { bytesPerSecToMbps, mbpsToBytesPerSec, formatMbps, rateBand } from '../src/units/dataRate';

describe('units extras', () => {
  it('converts distance units', () => {
    expect(kmToMiles(5)).toBe(3.1069);
    expect(milesToKm(10)).toBe(16.0934);
    expect(formatDistance(5)).toBe('5.00 km');
  });

  it('converts weight units', () => {
    expect(kgToPounds(10)).toBe(22.0462);
    expect(poundsToKg(10)).toBe(4.5359);
    expect(formatWeight(10)).toBe('10.00 kg');
  });

  it('converts length units', () => {
    expect(cmToInches(50)).toBe(19.685);
    expect(inchesToCm(12)).toBe(30.48);
    expect(formatLength(50)).toBe('50.00 cm');
  });

  it('converts speed units', () => {
    expect(kphToMph(60)).toBe(37.2823);
    expect(mphToKph(60)).toBe(96.5606);
    expect(formatSpeed(60)).toBe('60.00 kph');
  });

  it('converts pressure units', () => {
    expect(kpaToPsi(100)).toBe(14.5038);
    expect(psiToKpa(30)).toBe(206.8427);
    expect(formatPressure(100)).toBe('100.00 kPa');
  });

  it('converts energy units', () => {
    expect(joulesToCalories(1000)).toBe(239.0057);
    expect(caloriesToJoules(250)).toBe(1046);
    expect(formatEnergy(1000)).toBe('1000.00 J');
  });

  it('converts temperatures', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
    expect(celsiusToFahrenheit(100)).toBe(212);
    expect(fahrenheitToCelsius(32)).toBe(0);
    expect(fahrenheitToCelsius(212)).toBe(100);
    expect(formatTemperature(20)).toBe('20.00 C');
  });

  it('converts fuel economy', () => {
    expect(lPer100ToMpg(5)).toBe(47.04);
    expect(lPer100ToMpg(0)).toBe(0);
    expect(mpgToLPer100(47.04)).toBe(5);
    expect(mpgToLPer100(0)).toBe(0);
    expect(formatFuel(5)).toBe('5.0 L/100km');
  });

  it('converts angle units', () => {
    expect(degreesToRadians(180)).toBe(3.141593);
    expect(degreesToRadians(90)).toBe(1.570796);
    expect(radiansToDegrees(1.570796)).toBe(90);
    expect(formatAngle(45)).toBe('45.00 deg');
  });

  it('converts data transfer rates', () => {
    expect(bytesPerSecToMbps(1000000)).toBe(8);
    expect(mbpsToBytesPerSec(8)).toBe(1000000);
    expect(formatMbps(8)).toBe('8.0 Mbps');
    expect(rateBand(8)).toBe('standard');
  });
});
