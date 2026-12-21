import { describe, expect, it } from 'vitest';
import { isValidLatitude, clampLatitude } from '../src/validators/latitude';
import { isValidLongitude, clampLongitude } from '../src/validators/longitude';
import { isValidHumidity, clampHumidity } from '../src/validators/humidity';
import { isValidOpacity, clampOpacity } from '../src/validators/opacity';
import { isValidHexColor, normalizeHexColor, hexColorKind } from '../src/validators/hexColor';
import { isValidUuid, normalizeUuid, uuidKind } from '../src/validators/uuid';
import { isValidHostname, normalizeHostname, hostnameKind } from '../src/validators/hostname';
import { isValidMacAddress, normalizeMacAddress, macAddressKind } from '../src/validators/macAddress';
import { isValidIsoDateString, normalizeIsoDateString, isoDateStringKind } from '../src/validators/isoDateString';
import { isValidTimeOfDay, normalizeTimeOfDay, timeOfDayKind } from '../src/validators/timeOfDay';
import { isValidIsbn10, formatIsbn10 } from '../src/validators/isbn10';
import { isValidVin, normalizeVin, vinModelYear } from '../src/validators/vin';

describe('validators extras', () => {
  it('validates and clamps latitude values', () => {
    expect(isValidLatitude(45)).toBe(true);
    expect(isValidLatitude(90)).toBe(true);
    expect(isValidLatitude(120)).toBe(false);
    expect(clampLatitude(45)).toBe(45);
    expect(clampLatitude(-120)).toBe(-90);
    expect(clampLatitude(120)).toBe(90);
  });

  it('validates and clamps longitude values', () => {
    expect(isValidLongitude(30)).toBe(true);
    expect(isValidLongitude(180)).toBe(true);
    expect(isValidLongitude(200)).toBe(false);
    expect(clampLongitude(30)).toBe(30);
    expect(clampLongitude(-200)).toBe(-180);
    expect(clampLongitude(200)).toBe(180);
  });

  it('validates and clamps humidity values', () => {
    expect(isValidHumidity(45)).toBe(true);
    expect(isValidHumidity(100)).toBe(true);
    expect(isValidHumidity(120)).toBe(false);
    expect(clampHumidity(45)).toBe(45);
    expect(clampHumidity(-5)).toBe(0);
    expect(clampHumidity(120)).toBe(100);
  });

  it('validates and clamps opacity values', () => {
    expect(isValidOpacity(0.5)).toBe(true);
    expect(isValidOpacity(1)).toBe(true);
    expect(isValidOpacity(2)).toBe(false);
    expect(clampOpacity(0.5)).toBe(0.5);
    expect(clampOpacity(-1)).toBe(0);
    expect(clampOpacity(2)).toBe(1);
  });

  it('validates and normalizes hexColor strings', () => {
    expect(isValidHexColor('#A1B2C3')).toBe(true);
    expect(isValidHexColor('GGGGGG')).toBe(false);
    expect(normalizeHexColor(' a1b2c3 ')).toBe('#A1B2C3');
    expect(hexColorKind('#A1B2C3')).toBe('hashed');
  });

  it('validates and normalizes uuid strings', () => {
    expect(isValidUuid('123e4567-e89b-42d3-a456-426614174000')).toBe(true);
    expect(isValidUuid('123e4567-e89b-12d3-a456-426614174000')).toBe(false);
    expect(normalizeUuid(' 123E4567-E89B-42D3-A456-426614174000 ')).toBe('123e4567-e89b-42d3-a456-426614174000');
    expect(uuidKind('123e4567-e89b-42d3-a456-426614174000')).toBe('v4');
  });

  it('validates and normalizes hostname strings', () => {
    expect(isValidHostname('example.com')).toBe(true);
    expect(isValidHostname('-bad.com')).toBe(false);
    expect(normalizeHostname(' Example.COM. ')).toBe('example.com');
    expect(hostnameKind('example.com')).toBe('fqdn');
  });

  it('validates and normalizes macAddress strings', () => {
    expect(isValidMacAddress('00:1A:2B:3C:4D:5E')).toBe(true);
    expect(isValidMacAddress('00:1A:2B:3C:4D')).toBe(false);
    expect(normalizeMacAddress(' 00:1a:2b:3c:4d:5e ')).toBe('00:1A:2B:3C:4D:5E');
    expect(macAddressKind('00:1A:2B:3C:4D:5E')).toBe('unicast');
  });

  it('validates and normalizes isoDateString strings', () => {
    expect(isValidIsoDateString('2026-12-21')).toBe(true);
    expect(isValidIsoDateString('21-12-2026')).toBe(false);
    expect(normalizeIsoDateString(' 2026-12-21 ')).toBe('2026-12-21');
    expect(isoDateStringKind('2026-12-21')).toBe('modern');
  });

  it('validates and normalizes timeOfDay strings', () => {
    expect(isValidTimeOfDay('09:30')).toBe(true);
    expect(isValidTimeOfDay('24:00')).toBe(false);
    expect(normalizeTimeOfDay(' 09:30 ')).toBe('09:30');
    expect(timeOfDayKind('09:30')).toBe('am');
  });

  it('validates and formats ISBN-10 values', () => {
    expect(isValidIsbn10('0306406152')).toBe(true);
    expect(isValidIsbn10('0-306-40615-2')).toBe(true);
    expect(isValidIsbn10('0306406153')).toBe(false);
    expect(formatIsbn10('0306406152')).toBe('0-306-40615-2');
  });

  it('validates VIN shapes and model-year codes', () => {
    expect(isValidVin('1M8GDM9AXKP042788')).toBe(true);
    expect(isValidVin('1M8GDM9AXKP04278')).toBe(false);
    expect(isValidVin('1M8GDM9AIKP042788')).toBe(false);
    expect(normalizeVin(' 1m8gdm9axkp042788 ')).toBe('1M8GDM9AXKP042788');
    expect(vinModelYear('1M8GDM9AXKP042788')).toBe('K');
  });
});
