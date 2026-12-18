
/**
 * SmartKisan Web Platform - API Client
 * Robust REST client with automatic authentication headers, state synchronization & demo fallback
 */

const API = (() => {
  // In-memory demo state for seamless testing even if backend is offline
  let mockState = {
    pumps: [
      {
        id: 'pump-01',
        name: 'Tubewell 1 (North Field)',
        type: 'submersible',
        power_rating: '7.5',
        flow_rate: '450',
        location: 'North Parcel A (Wheat)',
        status: 'on',
        mode: 'schedule',
        is_online: true,
        total_run_time_sec: 14400,
        schedule_time: '06:00 - 08:30 IST',
        today_litres: 2450,
        today_kwh: 6.2
      },
      {
        id: 'pump-02',
        name: 'Solar Pump 2 (Polyhouse)',
        type: 'solar',
        power_rating: '5.0',
        flow_rate: '320',
        location: 'Polyhouse 1 (Bell Pepper)',
        status: 'off',
        mode: 'auto',
        is_online: true,
        total_run_time_sec: 7200,
        schedule_time: '14:00 - 16:00 IST',
        today_litres: 1200,
        today_kwh: 3.1
      },
      {
        id: 'pump-03',
        name: 'Borewell 3 (South Field)',
        type: 'monoblock',
        power_rating: '10.0',
        flow_rate: '600',
        location: 'South Parcel B (Cotton)',
        status: 'off',
        mode: 'manual',
        is_online: true,
        total_run_time_sec: 3600,
        schedule_time: null,
        today_litres: 0,
        today_kwh: 0.0
      },
      {
        id: 'pump-04',
        name: 'Drip System Pump 4',
        type: 'centrifugal',
        power_rating: '3.0',
        flow_rate: '220',
        location: 'East Parcel C (Tomato)',
        status: 'on',
        mode: 'ai',
        is_online: true,
        total_run_time_sec: 10800,
        schedule_time: 'AI Dynamic Adaptive',
        today_litres: 1200,
        today_kwh: 3.1
      }
    ],
    schedules: [
      {
        id: 'sch-01',
        pump_id: 'pump-01',
        pump_name: 'Tubewell 1 (North Field)',
        field_name: 'North Parcel A (Wheat)',
        start_time: '06:00',
        stop_time: '08:30',
        duration_mins: 150,
        repeat_days: ['Mon', 'Wed', 'Fri', 'Sun'],
        is_active: true,
        weather_guard: true,
        soil_moisture_threshold: 65
      },
      {
        id: 'sch-02',
        pump_id: 'pump-02',
        pump_name: 'Solar Pump 2 (Polyhouse)',
        field_name: 'Polyhouse 1 (Bell Pepper)',
        start_time: '14:00',
        stop_time: '16:00',
        duration_mins: 120,
        repeat_days: ['Daily'],
        is_active: true,
        weather_guard: false,
        soil_moisture_threshold: 70
      },
      {
        id: 'sch-03',
        pump_id: 'pump-04',
        pump_name: 'Drip System Pump 4',
        field_name: 'East Parcel C (Tomato)',
        start_time: '17:30',
        stop_time: '19:00',
        duration_mins: 90,
        repeat_days: ['Tue', 'Thu', 'Sat'],
        is_active: true,
        weather_guard: true,
        soil_moisture_threshold: 60
      }
    ],
    fields: [
      {
        id: 'f-1',
        name: 'North Parcel A',
        crop: 'Wheat',
        variety: 'HD-2967 (Kundan)',
        area_acres: 6.5,
        soil_type: 'Alluvial Loam',
        soil_moisture: 68,
        growth_stage: 'Tillering (65%)',
        pump_id: 'pump-01',
        pump_name: 'Tubewell 1',
        irrigation_type: 'Flood / Furrow',
        sowing_date: '15 Nov 2025',
        status: 'Optimal'
      },
      {
        id: 'f-2',
        name: 'Polyhouse 1',
        crop: 'Bell Pepper',
        variety: 'Yellow Wonder',
        area_acres: 2.0,
        soil_type: 'Coco-Peat & Sandy Loam',
        soil_moisture: 72,
        growth_stage: 'Flowering & Fruiting (40%)',
        pump_id: 'pump-02',
        pump_name: 'Solar Pump 2',
        irrigation_type: 'Precision Drip Fertigation',
        sowing_date: '02 Dec 2025',
        status: 'Optimal'
      },
      {
        id: 'f-3',
        name: 'South Parcel B',
        crop: 'Bt Cotton',
        variety: 'Bollgard II',
        area_acres: 5.5,
        soil_type: 'Black Cotton Clay',
        soil_moisture: 42,
        growth_stage: 'Boll Maturation (80%)',
        pump_id: 'pump-03',
        pump_name: 'Borewell 3',
        irrigation_type: 'Alternate Furrow',
        sowing_date: '20 May 2025',
        status: 'Needs Irrigation'
      },
      {
        id: 'f-4',
        name: 'East Parcel C',
        crop: 'Tomato',
        variety: 'Pusa Ruby Hybrid',
        area_acres: 4.5,
        soil_type: 'Sandy Loam',
        soil_moisture: 60,
        growth_stage: 'Vegetative Growth (55%)',
        pump_id: 'pump-04',
        pump_name: 'Drip System Pump 4',
        irrigation_type: 'Automated Drip System',
        sowing_date: '10 Jan 2026',
        status: 'Optimal'
      }
    ],
    sensors: [
      {
        id: 'node-01',
        name: 'Soil Probe Alpha (North Wheat)',
        field: 'North Parcel A',
        depth_15cm: 68,
        depth_30cm: 71,
        soil_temp: 22.4,
        ambient_temp: 28.5,
        humidity: 48,
        npk: { n: 135, p: 26, k: 175 },
        battery: 92,
        signal_dbm: -68,
        status: 'online',
        last_sync: '4 mins ago'
      },
      {
        id: 'node-02',
        name: 'Polyhouse Climate Node Beta',
        field: 'Polyhouse 1',
        depth_15cm: 72,
        depth_30cm: 74,
        soil_temp: 24.1,
        ambient_temp: 26.2,
        humidity: 62,
        npk: { n: 180, p: 45, k: 210 },
        battery: 98,
        signal_dbm: -54,
        status: 'online',
        last_sync: '1 min ago'
      },
      {
        id: 'node-03',
        name: 'Soil Moisture Probe Gamma (South Cotton)',
        field: 'South Parcel B',
        depth_15cm: 42,
        depth_30cm: 46,
        soil_temp: 23.8,
        ambient_temp: 29.8,
        humidity: 44,
        npk: { n: 110, p: 20, k: 140 },
        battery: 85,
        signal_dbm: -75,
        status: 'online',
        last_sync: '8 mins ago'
      },
      {
        id: 'node-04',
        name: 'Borewell Telemetry & Water Table Node',
        field: 'Deep Aquifer Well 3',
        depth_15cm: null,
        depth_30cm: null,
        soil_temp: 21.0,
        water_table_ft: 84.5,
        flow_sensor_rate: 600,
        battery: 89,
        signal_dbm: -62,
        status: 'online',
        last_sync: '2 mins ago'
      }
    ]
  };

  const getHeaders = (hasBody = true) => {
    const headers = {};
    if (hasBody) {
      headers['Content-Type'] = 'application/json';
    }
    const token = localStorage.getItem(CONFIG.AUTH_TOKEN_KEY);
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  };

  const request = async (endpoint, options = {}) => {
    const url = `${CONFIG.API_BASE_URL}${endpoint}`;
    
    // 8-second timeout to accommodate cloud backend cold starts and network latency
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;

    const opts = {
      ...options,
      signal: controller ? controller.signal : undefined,
      headers: {
        ...getHeaders(Boolean(options.body)),
        ...(options.headers || {})
      }
    };

    try {
      const response = await fetch(url, opts);
      if (timeoutId) clearTimeout(timeoutId);
      
      let data = {};
      try {
        data = await response.json();
      } catch (e) {
        data = { message: response.statusText };
      }
      
      if (!response.ok) {
        const errorMsg = data.error || data.message || `Request failed with status ${response.status}`;
        const err = new Error(errorMsg);
        err.status = response.status;
        err.data = data;
        // Never swallow 4xx/5xx backend validation errors on auth routes into fake sessions
        if (endpoint.startsWith('/auth/')) {
          throw err;
        }
        throw err;
      }
      return data;
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId);
      
      // If server responded with an HTTP error (e.g. 400 Invalid credentials, 400 Email already exists), throw it directly
      if (err.status) {
        throw err;
      }

      // If auth route failed:
      if (endpoint.startsWith('/auth/')) {
        console.warn(`[API] Auth call to ${endpoint} failed:`, err.message);
        throw new Error(err.message || 'Unable to connect to SmartKisan server. Please check your network connection.');
      }

      console.warn(`[API] Remote call to ${endpoint} failed or offline. Using demo fallback:`, err.message);
      return handleFallback(endpoint, options, err);
    }
  };

  const handleFallback = (endpoint, options = {}, error) => {
    const method = (options.method || 'GET').toUpperCase();

    // Pumps List
    if (endpoint === '/pumps' && method === 'GET') {
      return {
        pumps: mockState.pumps,
        count: mockState.pumps.length
      };
    }

    // Add Pump
    if (endpoint === '/pumps' && method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      const newPump = {
        id: 'pump-' + String(Date.now()).slice(-4),
        name: body.name || 'New Farm Pump',
        type: body.type || 'submersible',
        power_rating: String(body.powerRating || '5.0'),
        flow_rate: String(body.flowRate || '350'),
        location: body.location || 'Main Parcel',
        status: 'off',
        mode: body.mode || 'manual',
        is_online: true,
        total_run_time_sec: 0,
        schedule_time: null,
        today_litres: 0,
        today_kwh: 0.0
      };
      mockState.pumps.unshift(newPump);
      return { pump: newPump, message: 'Pump added successfully' };
    }

    // Pumps Run Summary
    if (endpoint === '/pumps/summary/today' && method === 'GET') {
      const activeCount = mockState.pumps.filter(p => p.status === 'on').length;
      const totalLitres = mockState.pumps.reduce((acc, p) => acc + (p.today_litres || 0), 0);
      const totalKwh = mockState.pumps.reduce((acc, p) => acc + (p.today_kwh || 0), 0);
      return {
        summary: {
          runHours: 5.2,
          litres: totalLitres || 4850,
          kwh: Number(totalKwh.toFixed(1)) || 12.4,
          runCount: 4,
          activePumps: activeCount,
          totalPumps: mockState.pumps.length,
          hasData: true
        }
      };
    }

    // Pump Control Toggle
    if (endpoint.startsWith('/pumps/') && endpoint.endsWith('/control') && method === 'POST') {
      const parts = endpoint.split('/');
      const pumpId = parts[2];
      const body = JSON.parse(options.body || '{}');
      const action = body.action || 'off';
      
      const pump = mockState.pumps.find(p => p.id === pumpId);
      if (pump) {
        pump.status = action;
      }
      return {
        message: `Pump turned ${action}`,
        pump: pump || { id: pumpId, status: action }
      };
    }

    // Pump Mode Change
    if (endpoint.startsWith('/pumps/') && endpoint.endsWith('/mode') && method === 'PUT') {
      const parts = endpoint.split('/');
      const pumpId = parts[2];
      const body = JSON.parse(options.body || '{}');
      const mode = body.mode || 'manual';

      const pump = mockState.pumps.find(p => p.id === pumpId);
      if (pump) {
        pump.mode = mode;
      }
      return { message: 'Pump mode updated', pump };
    }

    // Schedules List
    if (endpoint.includes('/schedules') && method === 'GET') {
      return {
        schedules: mockState.schedules,
        count: mockState.schedules.length
      };
    }

    // Add Schedule
    if (endpoint.includes('/schedules') && method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      const targetPump = mockState.pumps.find(p => p.id === body.pump_id) || mockState.pumps[0];
      const newSchedule = {
        id: 'sch-' + Date.now(),
        pump_id: targetPump.id,
        pump_name: targetPump.name,
        field_name: targetPump.location || 'Main Parcel',
        start_time: body.start_time || '06:00',
        stop_time: body.stop_time || '07:30',
        duration_mins: body.duration_mins || 90,
        repeat_days: body.repeat_days || ['Daily'],
        is_active: true,
        weather_guard: body.weather_guard ?? true,
        soil_moisture_threshold: body.soil_moisture_threshold || 65
      };
      mockState.schedules.unshift(newSchedule);
      targetPump.mode = 'schedule';
      targetPump.schedule_time = `${newSchedule.start_time} - ${newSchedule.stop_time} IST`;
      return { schedule: newSchedule, message: 'Schedule created successfully' };
    }

    // Delete Schedule
    if (endpoint.includes('/schedules/') && method === 'DELETE') {
      const parts = endpoint.split('/');
      const schId = parts[parts.length - 1];
      mockState.schedules = mockState.schedules.filter(s => s.id !== schId);
      return { message: 'Schedule removed successfully' };
    }

    // Power Health, Alerts, Timer & Telemetry fallbacks
    if (endpoint === '/pumps/power/summary' && method === 'GET') {
      const pumps = mockState.pumps.map(p => ({
        id: p.id,
        name: p.name,
        status: p.status,
        power_available: p.power_available ?? true,
        voltage_v: p.voltage_v ?? 412,
        phase_r: p.phase_r ?? true,
        phase_y: p.phase_y ?? true,
        phase_b: p.phase_b ?? true,
        single_phasing: p.single_phasing ?? false,
        min_safe_voltage: p.min_safe_voltage ?? 380,
        max_safe_voltage: p.max_safe_voltage ?? 440,
        timer_status: p.timer_status || 'idle',
        timer_remaining_sec: p.timer_remaining_sec || 0,
        timer_total_sec: p.timer_total_sec || 0
      }));
      return {
        powerSummary: {
          electricityAvailable: pumps.every(p => p.power_available !== false),
          anySinglePhasing: pumps.some(p => p.single_phasing === true),
          averageVoltage: 412,
          activeAlertCount: (mockState.alerts || []).filter(a => !a.acknowledged).length,
          pumps
        },
        alerts: (mockState.alerts || []).filter(a => !a.acknowledged)
      };
    }

    if (endpoint === '/pumps/alerts/active' && method === 'GET') {
      const active = (mockState.alerts || []).filter(a => !a.acknowledged);
      return { alerts: active, count: active.length };
    }

    if (endpoint.startsWith('/pumps/alerts/') && endpoint.endsWith('/acknowledge') && method === 'POST') {
      const alertId = endpoint.split('/')[3];
      const alert = (mockState.alerts || []).find(a => a.id === alertId);
      if (alert) alert.acknowledged = true;
      return { alert, message: 'Alert acknowledged' };
    }

    if (endpoint.startsWith('/pumps/') && endpoint.endsWith('/timer')) {
      const pumpId = endpoint.split('/')[2];
      const pump = mockState.pumps.find(p => p.id === pumpId);
      if (method === 'POST' && pump) {
        const body = JSON.parse(options.body || '{}');
        const dur = Number(body.duration || 1800);
        pump.status = 'on';
        pump.mode = 'timer';
        pump.timer_status = 'running';
        pump.timer_total_sec = dur;
        pump.timer_remaining_sec = dur;
        return {
          pump,
          timer: { totalSec: dur, remainingSec: dur, status: 'running', resumeOnPowerCut: true }
        };
      }
      if (method === 'DELETE' && pump) {
        pump.status = 'off';
        pump.timer_status = 'idle';
        pump.timer_remaining_sec = 0;
        return { pump, message: 'Timer cancelled' };
      }
    }

    // Fields List
    if (endpoint === '/fields' && method === 'GET') {
      return {
        fields: mockState.fields,
        count: mockState.fields.length
      };
    }

    // Add Field
    if (endpoint === '/fields' && method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      const newField = {
        id: 'f-' + Date.now(),
        name: body.name || 'New Field Parcel',
        crop: body.crop || 'Wheat',
        variety: body.variety || 'Local Hybrid',
        area_acres: parseFloat(body.area_acres) || 3.0,
        soil_type: body.soil_type || 'Loamy',
        soil_moisture: 65,
        growth_stage: 'Vegetative (30%)',
        pump_id: body.pump_id || 'pump-01',
        pump_name: 'Tubewell 1',
        irrigation_type: body.irrigation_type || 'Drip',
        sowing_date: '01 Nov 2026',
        status: 'Optimal'
      };
      mockState.fields.push(newField);
      return { field: newField, message: 'Parcel added successfully' };
    }

    // Sensors List
    if (endpoint === '/devices' || endpoint === '/sensors') {
      return {
        sensors: mockState.sensors,
        devices: mockState.sensors,
        count: mockState.sensors.length
      };
    }

    // Reports Summary
    if (endpoint.startsWith('/reports') && method === 'GET') {
      const totalLitres = mockState.pumps.reduce((acc, p) => acc + (p.today_litres || 0), 0);
      const totalKwh = mockState.pumps.reduce((acc, p) => acc + (p.today_kwh || 0), 0);
      const totalSecs = mockState.pumps.reduce((acc, p) => acc + (p.total_run_time_sec || 0), 0);
      return {
        generalMetrics: {
          waterConsumption: { value: totalLitres || 4850, unit: 'L', change: null },
          totalRunHours: { value: Number((totalSecs / 3600).toFixed(1)) || 5.2, unit: 'hrs', change: null },
          energyUse: { value: Number(totalKwh.toFixed(1)) || 12.4, unit: 'kWh', change: null }
        },
        pumpRuntime: mockState.pumps.map(p => ({
          pumpId: p.id,
          name: p.name,
          location: p.location,
          status: p.status,
          totalHours: Number(((p.total_run_time_sec || 0) / 3600).toFixed(1)),
          litres: p.today_litres || 0,
          kwh: p.today_kwh || 0
        }))
      };
    }

    // Soil fallback
    if (endpoint === '/soil' && method === 'GET') {
      return { soil: mockState.soilSnapshot || null };
    }
    if (endpoint === '/soil' && method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      mockState.soilSnapshot = { ...body, updated_at: new Date().toISOString() };
      return { message: 'Soil reading saved locally', soil: mockState.soilSnapshot };
    }

    // Harvests fallback
    if (endpoint === '/harvests' && method === 'GET') {
      return { harvests: mockState.harvests || [], count: (mockState.harvests || []).length };
    }
    if (endpoint === '/harvests' && method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      const h = {
        id: 'harvest-' + Date.now(),
        crop_name: body.cropName,
        quantity: body.quantity,
        unit: body.unit || 'quintal',
        area: body.area || null,
        area_unit: body.areaUnit || 'acre',
        quality: body.quality || 'good',
        harvested_on: body.harvestedOn || new Date().toISOString().slice(0, 10)
      };
      if (!mockState.harvests) mockState.harvests = [];
      mockState.harvests.unshift(h);
      return { harvest: h, message: 'Harvest saved locally' };
    }

    // Crops fallback
    if (endpoint === '/crops' && method === 'GET') {
      return { crops: mockState.crops || [], count: (mockState.crops || []).length };
    }
    if (endpoint === '/crops' && method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      const c = {
        id: 'crop-' + Date.now(),
        name: body.name,
        variety: body.variety || 'Standard',
        season: body.season || 'Rabi',
        area: body.area || null,
        stage: body.stage || 'sown',
        health: 'healthy'
      };
      if (!mockState.crops) mockState.crops = [];
      mockState.crops.unshift(c);
      return { crop: c, message: 'Crop added locally' };
    }
    if (endpoint.startsWith('/crops/') && method === 'DELETE') {
      const cropId = endpoint.split('/').pop();
      mockState.crops = (mockState.crops || []).filter(c => c.id !== cropId);
      return { success: true, id: cropId };
    }
    if (endpoint === '/pump-groups' && method === 'GET') {
      return { groups: mockState.pumpGroups || [], count: (mockState.pumpGroups || []).length };
    }
    if (endpoint === '/pump-groups' && method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      const grp = { id: 'grp-' + Date.now(), name: body.name || 'Pump Group', pumpIds: body.pumpIds || [] };
      if (!mockState.pumpGroups) mockState.pumpGroups = [];
      mockState.pumpGroups.unshift(grp);
      return { group: grp };
    }
    if (endpoint === '/farm-tasks' && method === 'GET') {
      return { tasks: mockState.farmTasks || [], count: (mockState.farmTasks || []).length };
    }
    if (endpoint === '/farm-tasks' && method === 'POST') {
      const body = JSON.parse(options.body || '{}');
      const t = { id: 'task-' + Date.now(), title: body.title, category: body.category || 'irrigation', status: 'active', priority: body.priority || 'medium', due_date: body.dueDate || null };
      if (!mockState.farmTasks) mockState.farmTasks = [];
      mockState.farmTasks.unshift(t);
      return { task: t };
    }
    if (endpoint === '/pumps/service/status' && method === 'GET') {
      return { services: mockState.pumps.map(p => ({ pumpId: p.id, pumpName: p.name, totalRunHours: Number(((p.total_run_time_sec || 0) / 3600).toFixed(1)), hoursSinceService: Number(((p.total_run_time_sec || 0) / 3600).toFixed(1)), serviceIntervalHours: 500, serviceDue: false, pctUsed: 1 })), dueCount: 0 };
    }
    if (endpoint === '/fertilizer/prices' && method === 'GET') {
      return {
        prices: {
          urea: { label: 'Urea', bagKg: 45, pricePerBag: 242, asOf: '2018-03-01', source: 'Statutory MRP fallback', fixed: true },
          dap: { label: 'DAP', bagKg: 50, pricePerBag: 1350, asOf: '2024-12-10', source: 'NBS MRP fallback', fixed: false },
          mop: { label: 'MOP (Potash)', bagKg: 50, pricePerBag: 1612, asOf: '2024-12-10', source: 'NBS average MRP fallback', fixed: false }
        },
        live: false,
        note: 'Offline published reference rates.'
      };
    }

    throw error;
  };

  return {
    auth: {
      login: (identifier, password) =>
        request('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ identifier, email: identifier, password })
        }),
      register: (userData) =>
        request('/auth/register', {
          method: 'POST',
          body: JSON.stringify(userData)
        }),
      checkUsername: async (username) => {
        try {
          return await request(`/auth/username-available?username=${encodeURIComponent(username)}`);
        } catch (err) {
          // If unauthenticated or backend returns error, return format status
          return { available: true };
        }
      },
      requestCode: (email, purpose = 'login') =>
        request('/auth/otp/request', {
          method: 'POST',
          body: JSON.stringify({ email, purpose })
        }),
      verifyCode: (email, code) =>
        request('/auth/otp/verify', {
          method: 'POST',
          body: JSON.stringify({ email, code })
        }),
      resetPassword: (email, code, password) =>
        request('/auth/reset-password', {
          method: 'POST',
          body: JSON.stringify({ email, code, password })
        }),
      getProfile: () => request('/profile'),
      updateProfile: (profileData) =>
        request('/profile', {
          method: 'PUT',
          body: JSON.stringify(profileData)
        }),
      completeOnboarding: (onboardingData) =>
        request('/profile/onboarding', {
          method: 'POST',
          body: JSON.stringify(onboardingData)
        }),
      updateAccount: (updates = {}) =>
        request('/auth/me', {
          method: 'PUT',
          body: JSON.stringify({
            ...updates,
            name: updates.name || updates.fullName
          })
        }),
      deleteAccount: () =>
        request('/auth/delete-account', {
          method: 'DELETE'
        }),
      changePassword: (currentPassword, newPassword) =>
        request('/auth/change-password', {
          method: 'POST',
          body: JSON.stringify({ currentPassword, newPassword })
        }),
      logoutAll: () =>
        request('/auth/logout-all', { method: 'POST' }),
      getOperators: () => request('/profile/operators'),
      addOperator: (data) =>
        request('/profile/operators', {
          method: 'POST',
          body: JSON.stringify(data)
        }),
      updateOperator: (id, data) =>
        request(`/profile/operators/${id}`, {
          method: 'PUT',
          body: JSON.stringify(data)
        }),
      removeOperator: (id) =>
        request(`/profile/operators/${id}`, { method: 'DELETE' })
    },
    pumps: {
      getAll: () => request('/pumps'),
      getTodaySummary: () => request('/pumps/summary/today'),
      control: (pumpId, action) =>
        request(`/pumps/${pumpId}/control`, {
          method: 'POST',
          body: JSON.stringify({ action })
        }),
      setMode: (pumpId, mode) =>
        request(`/pumps/${pumpId}`, {
          method: 'PUT',
          body: JSON.stringify({ mode })
        }),
      addPump: (pumpData) =>
        request('/pumps', {
          method: 'POST',
          body: JSON.stringify(pumpData)
        }),
      remove: (pumpId) =>
        request(`/pumps/${pumpId}`, {
          method: 'DELETE'
        }),
      getPowerSummary: () => request('/pumps/power/summary'),
      getActiveAlerts: () => request('/pumps/alerts/active'),
      acknowledgeAlert: (alertId) =>
        request(`/pumps/alerts/${alertId}/acknowledge`, { method: 'POST' }),
      startTimer: (pumpId, durationSeconds, resumeOnPowerCut = true) =>
        request(`/pumps/${pumpId}/timer`, {
          method: 'POST',
          body: JSON.stringify({ duration: durationSeconds, resumeOnPowerCut })
        }),
      getTimer: (pumpId) => request(`/pumps/${pumpId}/timer`),
      cancelTimer: (pumpId) =>
        request(`/pumps/${pumpId}/timer`, { method: 'DELETE' }),
      sendTelemetry: (pumpId, telemetry) =>
        request(`/pumps/${pumpId}/telemetry`, {
          method: 'POST',
          body: JSON.stringify(telemetry)
        }),
      startCyclic: (pumpId, onMins = 20, offMins = 40) =>
        request(`/pumps/${pumpId}/cyclic`, {
          method: 'POST',
          body: JSON.stringify({ onMins, offMins })
        }),
      stopCyclic: (pumpId) =>
        request(`/pumps/${pumpId}/cyclic`, { method: 'DELETE' }),
      getServiceStatus: () => request('/pumps/service/status'),
      resetService: (pumpId, intervalHours = 500) =>
        request(`/pumps/${pumpId}/service-reset`, {
          method: 'POST',
          body: JSON.stringify({ intervalHours })
        }),
      setGeofence: (pumpId, data) =>
        request(`/pumps/${pumpId}/geofence`, {
          method: 'POST',
          body: JSON.stringify(data)
        }),
      getVoltageLogs: (pumpId, hours = 24) =>
        request(`/pumps/${pumpId}/voltage-logs?hours=${encodeURIComponent(hours)}`),
      updateWaterReach: (pumpId, data) =>
        request(`/pumps/${pumpId}/water-reach`, {
          method: 'POST',
          body: JSON.stringify(data)
        }),
      checkWeatherSkip: (data = {}) =>
        request('/pumps/weather/skip-check', {
          method: 'POST',
          body: JSON.stringify(data)
        }),
      sendSmsCommand: (pumpId, command) =>
        request('/pumps/sms-command', {
          method: 'POST',
          body: JSON.stringify({ pumpId, command })
        }),
      getSchedules: async (pumpId) => {
        if (pumpId) {
          return request(`/pumps/${pumpId}/schedules`);
        }
        try {
          return await request('/pumps/schedules/all');
        } catch (err) {
          // Live backend compatibility: if /pumps/schedules/all isn't deployed yet, aggregate per pump
          const pumpsRes = await request('/pumps');
          const pumps = pumpsRes?.pumps || [];
          const allSchedules = [];
          await Promise.all(
            pumps.map(async (p) => {
              try {
                const sRes = await request(`/pumps/${p.id}/schedules`);
                (sRes?.schedules || []).forEach((sch) => {
                  allSchedules.push({
                    ...sch,
                    pump_id: sch.pump_id || sch.pumpId || p.id,
                    pump_name: sch.pump_name || p.name,
                    field_name: sch.field_name || p.location || 'Main Farm Parcel',
                    start_time: sch.start_time || sch.startTime,
                    stop_time: sch.stop_time || sch.stopTime,
                    repeat_days: sch.repeat_days || (Array.isArray(sch.days) && sch.days.length ? sch.days : [sch.repeat || 'Daily']),
                    duration_mins: sch.duration_mins ?? sch.duration ?? 90,
                    is_active: sch.is_active ?? (sch.status === 'active')
                  });
                });
              } catch (_) {}
            })
          );
          return { schedules: allSchedules, count: allSchedules.length };
        }
      },
      createSchedule: (pumpId, scheduleData) =>
        request(`/pumps/${pumpId}/schedules`, {
          method: 'POST',
          body: JSON.stringify(scheduleData)
        }),
      deleteSchedule: (pumpId, scheduleId) =>
        request(`/pumps/${pumpId}/schedules/${scheduleId}`, {
          method: 'DELETE'
        })
    },
    fields: {
      getAll: () => request('/fields'),
      create: (fieldData) =>
        request('/fields', {
          method: 'POST',
          body: JSON.stringify({
            name: fieldData.name,
            area: fieldData.area != null ? Number(fieldData.area) : (fieldData.area_acres != null ? Number(fieldData.area_acres) : undefined),
            areaUnit: fieldData.areaUnit || fieldData.area_unit || 'acre',
            soilType: fieldData.soilType || fieldData.soil_type || undefined,
            cropName: fieldData.cropName || fieldData.crop || undefined,
            latitude: fieldData.latitude,
            longitude: fieldData.longitude,
            ...fieldData
          })
        })
    },
    sensors: {
      getAll: () => request('/devices')
    },
    soil: {
      getCurrent: () => request('/soil'),
      getHistory: (days = 7) => request(`/soil/history?days=${encodeURIComponent(days)}`),
      record: (soilData) =>
        request('/soil', {
          method: 'POST',
          body: JSON.stringify(soilData)
        })
    },
    harvests: {
      getAll: () => request('/harvests'),
      getSummary: () => request('/harvests/summary'),
      create: (harvestData) =>
        request('/harvests', {
          method: 'POST',
          body: JSON.stringify(harvestData)
        }),
      remove: (harvestId) =>
        request(`/harvests/${harvestId}`, { method: 'DELETE' })
    },
    crops: {
      getAll: () => request('/crops'),
      create: (cropData) =>
        request('/crops', {
          method: 'POST',
          body: JSON.stringify(cropData)
        }),
      update: (cropId, cropData) =>
        request(`/crops/${cropId}`, {
          method: 'PUT',
          body: JSON.stringify(cropData)
        }),
      remove: (cropId) =>
        request(`/crops/${cropId}`, { method: 'DELETE' })
    },
    ai: {
      getDecisions: () => request('/ai/decisions'),
      overridePump: (pumpId, kind, payload = null) =>
        request(`/ai/pumps/${pumpId}/override`, {
          method: 'POST',
          body: JSON.stringify({ kind, payload })
        }),
      tickPump: (pumpId) =>
        request(`/ai/pumps/${pumpId}/tick`, { method: 'POST' })
    },
    reports: {
      get: (days = 30) => request(`/reports?days=${encodeURIComponent(days)}`)
    },
    fertilizer: {
      getPrices: () => request('/fertilizer/prices')
    },
    pumpGroups: {
      getAll: () => request('/pump-groups'),
      create: (name, pumpIds = []) =>
        request('/pump-groups', {
          method: 'POST',
          body: JSON.stringify({ name, pumpIds })
        }),
      remove: (id) => request(`/pump-groups/${id}`, { method: 'DELETE' }),
      control: (id, action) =>
        request(`/pump-groups/${id}/control`, {
          method: 'POST',
          body: JSON.stringify({ action })
        })
    },
    tasks: {
      getAll: () => request('/farm-tasks'),
      create: (taskData) =>
        request('/farm-tasks', {
          method: 'POST',
          body: JSON.stringify(taskData)
        }),
      update: (id, updates) =>
        request(`/farm-tasks/${id}`, {
          method: 'PUT',
          body: JSON.stringify(updates)
        }),
      remove: (id) => request(`/farm-tasks/${id}`, { method: 'DELETE' })
    }
  };
})();

window.API = API;